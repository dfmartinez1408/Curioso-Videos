import json, sys, whisper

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

    r, words = run(hint or None)
    # The OCR hint sometimes makes Whisper drop a whole 30 s window (video 49 lost its first 28 s).
    # If the words start late, retry without the hint and keep the transcript that covers more.
    if hint and (not words or words[0]["s"] > 3.0):
        r2, words2 = run(None)
        if words2 and (not words or len(words2) > len(words)):
            r, words = r2, words2
            print(n, "hint dropped part of the audio; using the transcript without hint", flush=True)
    json.dump({"text": r["text"].strip(), "words": words}, open(f"{n}/asr.json", "w"), ensure_ascii=False)
    print(n, "OK", flush=True)
