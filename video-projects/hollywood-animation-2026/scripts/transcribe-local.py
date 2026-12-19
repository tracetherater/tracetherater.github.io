import argparse
import hashlib
import json
from pathlib import Path

from faster_whisper import WhisperModel


ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description="Create word-timed captions with local Whisper.")
    parser.add_argument("--model", default="small", help="faster-whisper model name (default: small)")
    parser.add_argument("--device", default="cpu", choices=("cpu", "cuda"), help="inference device")
    args = parser.parse_args()

    config = json.loads((ROOT / "production.json").read_text(encoding="utf-8"))
    audio = (ROOT / config["narration"]).resolve()
    if not audio.is_file():
        raise FileNotFoundError(f"Narration audio does not exist: {audio}")

    model = WhisperModel(
        args.model,
        device=args.device,
        compute_type="int8" if args.device == "cpu" else "float16",
    )
    segments, _ = model.transcribe(str(audio), word_timestamps=True, vad_filter=True)
    words = []
    for segment in segments:
        for word in segment.words or []:
            text = word.word.strip()
            if text and word.end > word.start:
                words.append({
                    "text": text,
                    "startMs": round(word.start * 1000),
                    "endMs": round(word.end * 1000),
                    "confidence": round(word.probability, 4),
                })

    if not words:
        raise RuntimeError("Whisper returned no timestamped words; no captions were written.")

    result = {
        "source": "faster-whisper-local",
        "audioSha256": hashlib.sha256(audio.read_bytes()).hexdigest(),
        "words": words,
    }
    destination = ROOT / "public" / "captions.local.json"
    destination.parent.mkdir(parents=True, exist_ok=True)
    destination.write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Wrote {len(words)} locally transcribed words to {destination}")


if __name__ == "__main__":
    main()
