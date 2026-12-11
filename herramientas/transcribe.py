import difflib, json, re, sys, unicodedata, whisper

norm = lambda w: re.sub(r"[^a-z0-9]", "", "".join(
    c for c in unicodedata.normalize("NFD", w.lower()) if unicodedata.category(c) != "Mn"))

model = whisper.load_model(sys.argv[1])
for n in sys.argv[2:]:
    caps = json.load(open(f"{n}/caps.json")) if n != "07_babavanga" else []
    hint = " ".join(s for _, s in caps if s)[:600].lower()
    def run(prompt):
        r = model.transcribe(f"{n}/voz.wav", language="es", word_timestamps=True,
                             initial_prompt=prompt, condition_on_previous_text=False)
        words = [{"w": w["word"].strip(), "s": round(w["start"], 2), "e": round(w["end"], 2)}
                 for seg in r["segments"] for w in seg["words"]]
        return r, words

    # The OCR hint helps with names, but sometimes makes Whisper drop or invent a whole 30 s window
    # (video 49 lost its first 28 s; video 52 got 17 s of gibberish). Transcribe with and without
    # the hint and keep the one whose words match the burned-in captions best.
    cap_tokens = [norm(w) for _, s in caps for w in s.split() if norm(w)]
    def score(words):
        toks = [norm(w["w"]) for w in words if norm(w["w"])]
        return sum(b.size for b in difflib.SequenceMatcher(None, toks, cap_tokens, autojunk=False).get_matching_blocks())
    r, words = run(hint or None)
    if hint:
        r2, words2 = run(None)
        s1, s2 = score(words), score(words2)
        if s2 > s1:
            r, words = r2, words2
            print(n, f"using the transcript without hint (caption match {s2} vs {s1})", flush=True)
    json.dump({"text": r["text"].strip(), "words": words}, open(f"{n}/asr.json", "w"), ensure_ascii=False)
    print(n, "OK", flush=True)
