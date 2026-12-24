// Voice guide using the browser's own text-to-speech. No files, no cost.
// It prefers a female English voice. Which voices exist depends on the device.
const FEMALE = /zira|jenny|aria|samantha|susan|hazel|karen|tessa|moira|fiona|google uk english female|google us english|female/i;

export function voiceSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
}

function pickVoice() {
  const en = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
  return en.find((v) => FEMALE.test(v.name)) || en[0] || null;
}

// Long texts are spoken sentence by sentence (Chrome can cut off long ones).
export function speak(text, onEnd) {
  if (!voiceSupported()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const parts = text.match(/[^.!?]+[.!?]?/g)?.map((s) => s.trim()).filter(Boolean) || [text];
  const voice = pickVoice();
  parts.forEach((part, i) => {
    const u = new SpeechSynthesisUtterance(part);
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    } else u.lang = "en-US";
    u.rate = 0.95;
    u.pitch = 1.1;
    if (i === parts.length - 1) {
      u.onend = () => onEnd && onEnd();
      u.onerror = () => onEnd && onEnd();
    }
    synth.speak(u);
  });
}

export function stopSpeaking() {
  if (voiceSupported()) window.speechSynthesis.cancel();
}

const say = (s) => String(s).replace(/(\d)-(\d)/g, "$1 to $2").replace(/\s?s$/, " seconds");

export function guideText(ex, d, intro = "") {
  return [
    intro,
    `${ex.name}.`,
    `Do ${d.sets} sets of ${say(d.reps)} reps.`.replace("reps.", /seconds/.test(say(d.reps)) ? "hold." : "reps."),
    `Rest ${d.rest} seconds between sets.`,
    ex.howTo,
    `Tip: ${ex.tip}`,
  ]
    .filter(Boolean)
    .join(" ");
}
