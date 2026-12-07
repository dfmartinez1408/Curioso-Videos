import json, sys, whisper

model = whisper.load_model(sys.argv[1])
for n in sys.argv[2:]:
    caps = json.load(open(f"{n}/caps.json")) if n != "07_babavanga" else []
    hint = " ".join(s for _, s in caps if s)[:600].lower()
    r = model.transcribe(f"{n}/voz.wav", language="es", word_timestamps=True,
                         initial_prompt=hint or None, condition_on_previous_text=False)
    words = [{"w": w["word"].strip(), "s": round(w["start"], 2), "e": round(w["end"], 2)}
             for seg in r["segments"] for w in seg["words"]]
    json.dump({"text": r["text"].strip(), "words": words}, open(f"{n}/asr.json", "w"), ensure_ascii=False)
    print(n, "OK", flush=True)
