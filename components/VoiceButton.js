"use client";
import { useEffect, useState } from "react";
import { defaults } from "@/lib/defaults";
import { guideText, speak, stopSpeaking, voiceSupported } from "@/lib/voice";

const SpeakerIcon = ({ on }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M11 5 6 9H3v6h3l5 4V5Z" />
    {on ? <path d="M16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12" /> : <path d="m17 9 4 6m0-6-4 6" />}
  </svg>
);

export default function VoiceButton({ ex, label = "Voice guide", intro = "", className = "" }) {
  const [ok, setOk] = useState(false);
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOk(voiceSupported());
    return () => stopSpeaking();
  }, []);

  if (!ok) return null;

  function toggle() {
    if (on) {
      stopSpeaking();
      setOn(false);
      return;
    }
    setOn(true);
    speak(guideText(ex, defaults(ex), intro), () => setOn(false));
  }

  return (
    <button
      onClick={toggle}
      aria-pressed={on}
      className={`flex items-center gap-2 rounded-xl border px-5 py-3 text-sm font-medium transition-colors ${
        on ? "border-lime bg-lime/10 text-lime" : "border-line text-white hover:border-lime"
      } ${className}`}
    >
      <SpeakerIcon on={on} /> {on ? "Stop voice" : label}
    </button>
  );
}
