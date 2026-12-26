import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { soundEngine } from "../utils/soundEngine";

const SURPRISE_WORDS = [
  {
    word: "Casualidad...",
    whisper: "que cruzó nuestros caminos",
  },
  {
    word: "Sonrisas...",
    whisper: "que alegran cualquier día",
  },
  {
    word: "Momentos...",
    whisper: "que quiero seguir guardando",
  },
  {
    word: "Sorpresas...",
    whisper: "como encontrarte a ti",
  },
];

export default function Surprise({ onContinue }) {
  const screenRef = useRef(null);
  const wordsRef = useRef([]);
  const messageRef = useRef(null);
  const buttonRef = useRef(null);

  const [litWords, setLitWords] = useState({});

  useEffect(() => {
    const animation = gsap.timeline();

    animation
      .fromTo(screenRef.current, { opacity: 0 }, { opacity: 1, duration: 0.55 })
      .fromTo(
        wordsRef.current,
        {
          opacity: 0,
          scale: 0.6,
          y: 20,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.45,
          ease: "back.out(1.7)",
        },
        "-=0.15"
      )
      .fromTo(
        messageRef.current,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power3.out",
        },
        "+=0.25"
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.65 },
        "-=0.2"
      );

    // Gentle continuous floating motion for constellation words
    const floatTweens = wordsRef.current.map((el, i) => {
      if (!el) return null;
      return gsap.to(el, {
        y: i % 2 === 0 ? -8 : 8,
        duration: 2.8 + i * 0.45,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.2 + i * 0.25,
      });
    });

    return () => {
      animation.kill();
      floatTweens.forEach((t) => t?.kill());
    };
  }, []);

  const handleLightWord = (index) => {
    soundEngine.playSparkle(index);
    setLitWords((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const litCount = Object.values(litWords).filter(Boolean).length;

  return (
    <main className="paper-screen surprise-screen" ref={screenRef}>
      <p className="paper-caption surprise-caption">
        Y SI ALGO HE APRENDIDO...
      </p>

      <div className="surprise-words">
        {SURPRISE_WORDS.map((item, index) => {
          const isLit = Boolean(litWords[index]);
          return (
            <button
              key={item.word}
              type="button"
              ref={(element) => (wordsRef.current[index] = element)}
              className={`surprise-word surprise-word-${index + 1} ${
                isLit ? "is-lit" : ""
              }`}
              onClick={() => handleLightWord(index)}
            >
              <span className="surprise-word-main">{item.word}</span>
              {isLit && (
                <span className="surprise-word-sub">{item.whisper} ♡</span>
              )}
            </button>
          );
        })}
      </div>

      <section
        className={`surprise-message ${litCount === 4 ? "is-all-lit" : ""}`}
        ref={messageRef}
      >
        <span className="surprise-heart">♡</span>

        <h1>
          A veces, las cosas más bonitas
          <br />
          comienzan sin planearse...
        </h1>

        <p>Y esta es una de esas sorpresas.</p>

        <div className="surprise-flower">✿</div>

        <p className="surprise-hint">
          {litCount < 4
            ? `Toca las palabras flotantes (${litCount}/4) ✧`
            : "Todas brillan como tú ✨"}
        </p>
      </section>

      <button
        ref={buttonRef}
        className="paper-button surprise-button"
        onClick={onContinue}
      >
        CONTINUAR <span>→</span>
      </button>

      <span className="surprise-star surprise-star-one" aria-hidden="true">
        ✧
      </span>
      <span className="surprise-star surprise-star-two" aria-hidden="true">
        ✦
      </span>
      <span className="surprise-star surprise-star-three" aria-hidden="true">
        ♡
      </span>
    </main>
  );
}
