"""Re-narrate a finished video with Jorge (es-MX-JorgeNeural, +15%) keeping burned-in captions in sync.

Each video slice is sped up or slowed down so its sentence fits with a short pause after it.

Usage: python revoz.py <folder>   (folder holds original.mp4, guion.txt, asr.json)
"""
import difflib, json, os, re, subprocess, sys, unicodedata
from concurrent.futures import ThreadPoolExecutor

GEN = str(__import__("pathlib").Path(__file__).resolve().parent.parent / "generar_audio.py")
GAP = float(os.environ.get("GAP", 0.12))    # pause after each sentence (max 0.15 s asked)
FMIN = float(os.environ.get("FMIN", 0.6))   # fastest allowed video speed-up (slice duration factor)
n = sys.argv[1]
run = lambda *a: subprocess.run(a, check=True, capture_output=True, text=True).stdout
dur = lambda f: float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f))
norm = lambda w: re.sub(r"[^a-z0-9]", "", "".join(
    c for c in unicodedata.normalize("NFD", w.lower()) if unicodedata.category(c) != "Mn"))

sents = [s.strip() for s in open(f"{n}/guion.txt", encoding="utf-8").read().splitlines() if s.strip()]
asr = json.load(open(f"{n}/asr.json"))["words"]
VID = dur(f"{n}/original.mp4")

# --- align script tokens to ASR words -> start time of each sentence in the original
st, owner = [], []
for k, s in enumerate(sents):
    for w in s.split():
        if norm(w): st.append(norm(w)); owner.append(k)
at = [norm(w["w"]) for w in asr]
m = {}
for b in difflib.SequenceMatcher(None, st, at, autojunk=False).get_matching_blocks():
    for i in range(b.size): m[b.a + i] = b.b + i
starts = []
for k in range(len(sents)):
    idx = [i for i, o in enumerate(owner) if o == k]
    hit = next((i for i in idx if i in m), None)
    if hit is None: raise SystemExit(f"{n}: could not align sentence {k}: {sents[k]}")
    t = asr[m[hit]]["s"] - (hit - idx[0]) * 0.3
    if starts: t = max(t, starts[-1] + 0.3)
    starts.append(round(max(t, 0.0), 2))
# refine with burned-in caption onsets (OCR): the caption chunk appears when its first word is spoken
try:
    caps = json.load(open(f"{n}/caps.json"))
    cs = [(t, norm(txt)) for t, txt in caps]
    for k in range(len(sents)):
        ws = [norm(w) for w in sents[k].split() if norm(w)]
        key = "".join(ws[:2])
        cands = [t for t, c in cs if 0 <= c.find(key) <= 3 and abs(t - starts[k]) < 4]
        if not cands:
            cands = [t for t, txt in caps if ws[0] in [norm(w) for w in txt.split() if norm(w)][:2]
                     and abs(t - starts[k]) < 1.5]
        # order rule: a sentence can't start before the previous sentence's last word was shown
        # (video 50: "en dos mil veintidós" was anchored on the caption of "...en dos mil diecinueve")
        if k:
            pw = [w for w in [norm(x) for x in sents[k - 1].split()][-3:] if len(w) >= 4]
            seen = lambda t: "".join(dict.fromkeys(c for u, c in cs if starts[k - 1] <= u <= t + 0.05))
            if pw and pw[-1][:5] in seen(starts[k] + 4):   # skip if OCR never shows that word
                cands = [t for t in cands if pw[-1][:5] in seen(t)]
        if cands:
            # earliest frame of the closest run of matching frames
            best = min(cands, key=lambda t: abs(t - starts[k]))
            run_ = [t for t in cands if t <= best]
            while len(run_) > 1 and best - run_[-2] < 0.35: best = run_[-2]; run_.pop()
            starts[k] = round(max(best - 0.1, 0.0), 2)
except FileNotFoundError:
    pass
for k in range(1, len(starts)):
    starts[k] = max(starts[k], starts[k-1] + 0.3)
# snap each sentence start back to the start of the scene transition that opens it, so the new
# image never shows up before the voice (video 51: scenes led the voice by 0.1-0.3 s).
# Scene score is measured above the caption band (captions sit at y>=1330).
_sc = subprocess.run(["ffmpeg", "-i", f"{n}/original.mp4", "-vf",
                      "crop=iw:1250:0:0,select='gte(scene,0)',metadata=print:key=lavfi.scene_score",
                      "-f", "null", "-"], capture_output=True, text=True).stderr
SC = [(float(a), float(b)) for a, b in re.findall(r"pts_time:([0-9.]+).*?scene_score=([0-9.]+)", _sc, re.S)]
for k in range(1, len(starts)):
    win = [i for i, (a, _) in enumerate(SC) if starts[k] - 0.5 <= a <= starts[k] + 0.1]
    if not win: continue
    i = max(win, key=lambda i: SC[i][1])
    if SC[i][1] < 0.015: continue                      # no scene change at this sentence
    while i > 0 and SC[i - 1][1] >= 0.012 and SC[i - 1][0] >= starts[k] - 0.6: i -= 1
    if SC[i][0] < starts[k]:
        starts[k] = round(max(SC[i][0], starts[k - 1] + 0.3), 3)
if os.environ.get("DRYRUN"):
    print(n, "starts", starts); raise SystemExit
lastidx = [i for i, o in enumerate(owner) if o == len(sents) - 1]
hits = [i for i in lastidx if i in m]
speech_end = min(asr[m[hits[-1]]]["e"] + (lastidx[-1] - hits[-1]) * 0.3, VID - 0.2)

# --- Jorge audio per sentence, trimmed of edge-tts padding
def gen(k):
    run("python", GEN, "--texto", sents[k], "-o", f"{n}/seg_{k:02d}.mp3")
    run("ffmpeg", "-y", "-v", "error", "-i", f"{n}/seg_{k:02d}.mp3", "-af",
        "silenceremove=start_periods=1:start_threshold=-45dB,areverse,"
        "silenceremove=start_periods=1:start_threshold=-45dB,areverse",
        "-ar", "48000", "-ac", "2", f"{n}/seg_{k:02d}.wav")
    return dur(f"{n}/seg_{k:02d}.wav")
with ThreadPoolExecutor(4) as ex: speech = list(ex.map(gen, range(len(sents))))

# --- slice video at sentence starts, retime each slice so its sentence + GAP fills it
N = len(sents); cut = [0.0] + starts[1:] + [VID]
pos, total, report, expr = [], 0.0, [], None
pieces = []
for k in range(N):
    slot = cut[k + 1] - cut[k]
    pre = starts[0] if k == 0 else 0.0
    post = (VID - speech_end) if k == N - 1 else GAP
    f = max(FMIN, (speech[k] + post) / (slot - pre)); D = f * slot
    pieces.append((cut[k], total, f))
    pos.append(total + pre * f); total += D
    report.append(f"x{f:.2f}")
expr = f"{pieces[-1][1]:.4f}+(T-{pieces[-1][0]:.4f})*{pieces[-1][2]:.5f}"
for c0, o, f in reversed(pieces[:-1]):
    nxt = pieces[pieces.index((c0, o, f)) + 1][0]
    expr = f"if(lt(T,{nxt:.4f}),{o:.4f}+(T-{c0:.4f})*{f:.5f},{expr})"
fc = f"[0:v]setpts='({expr})/TB',fps=30[v]"
ains = sum([["-i", f"{n}/seg_{k:02d}.wav"] for k in range(N)], [])
afc = ";".join(f"[{k+1}:a]adelay={int(pos[k]*1000)}|{int(pos[k]*1000)}[a{k}]" for k in range(N))
afc += ";" + "".join(f"[a{k}]" for k in range(N)) + \
       f"amix=inputs={N}:normalize=0,apad,atrim=0:{total:.3f},loudnorm=I=-14:TP=-1.5:LRA=11[a]"
run("ffmpeg", "-y", "-v", "error", "-i", f"{n}/original.mp4", *ains, "-filter_complex", fc + ";" + afc,
    "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "medium", "-threads", "2", "-crf", "20", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", f"{n}/{n}_jorge.mp4")
print("starts", starts)
json.dump({"starts": starts, "new_starts": pos, "speech": speech}, open(f"{n}/timing.json", "w"))
print(f"{n}: {VID:.1f}s -> {total:.1f}s  stretch {min(report)}..{max(report)}  starts={starts}")
