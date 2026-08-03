import { useEffect, useState } from "react";

const TYPING_SPEED = 90;
const DELETING_SPEED = 45;
const HOLD_DURATION = 1600;

/**
 * تأثير الكتابة (Typing Effect) للعناوين: يكتب الجملة ثم يمسحها ثم ينتقل للتالية.
 * @param {string[]} phrases قائمة الجمل المتناوبة
 */
export default function TypingEffect({ phrases, className = "" }) {
  const [text, setText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIndex % phrases.length];

    let timeout;
    if (!deleting && text === current) {
      // توقف قصير بعد اكتمال الكتابة
      timeout = setTimeout(() => setDeleting(true), HOLD_DURATION);
    } else if (deleting && text === "") {
      setDeleting(false);
      setPhraseIndex((i) => (i + 1) % phrases.length);
    } else {
      timeout = setTimeout(
        () => setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)),
        deleting ? DELETING_SPEED : TYPING_SPEED
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIndex, phrases]);

  return (
    <span className={className} aria-live="polite">
      {text}
      <span className="typing-caret" aria-hidden="true" />
    </span>
  );
}
