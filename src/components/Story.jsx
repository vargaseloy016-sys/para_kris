import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import PolaroidCard from "./PolaroidCard";
import { PERSONALIZE } from "../data/personalize";
import { usePaperTilt } from "../hooks/usePaperTilt";
import { soundEngine } from "../utils/soundEngine";

export default function Story({ onContinue }) {
  const noteRef = useRef(null);
  const stickerRef = useRef(null);
  const polaroidRef = useRef(null);
  const buttonRef = useRef(null);
  const pathRef = useRef(null);

  const [stickerFlipped, setStickerFlipped] = useState(false);
  const { tiltStyle, tiltHandlers } = usePaperTilt(3);

  useEffect(() => {
    const animation = gsap.timeline();

    animation
      .fromTo(
        noteRef.current,
        { opacity: 0, y: 45, rotation: 4 },
        {
          opacity: 1,
          y: 0,
          rotation: 2,
          duration: 1.05,
          ease: "power3.out",
        }
      )
      .fromTo(
        stickerRef.current,
        { opacity: 0, scale: 0.7, rotation: -12 },
        {
          opacity: 1,
          scale: 1,
          rotation: -6,
          duration: 0.7,
          ease: "back.out(1.7)",
        },
        "-=0.5"
      )
      .fromTo(
        polaroidRef.current,
        { opacity: 0, x: 35, rotation: 9 },
        {
          opacity: 1,
          x: 0,
          rotation: 5,
          duration: 0.85,
          ease: "back.out(1.4)",
        },
        "-=0.45"
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.65 },
        "-=0.25"
      );

    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      gsap.fromTo(
        pathRef.current,
        { strokeDasharray: length, strokeDashoffset: length },
        { strokeDashoffset: 0, duration: 1.4, delay: 0.55, ease: "power2.out" }
      );
    }

    return () => animation.kill();
  }, []);

  const handleStickerClick = () => {
    soundEngine.playSparkle(stickerFlipped ? 0 : 1);
    setStickerFlipped((prev) => !prev);
  };

  return (
    <main className="paper-screen story-paper-screen">
      <p className="paper-caption">UN PEQUEÑO RECUERDO</p>

      <button
        type="button"
        className={`story-sticker story-sticker--interactive ${
          stickerFlipped ? "is-flipped" : ""
        }`}
        ref={stickerRef}
        onClick={handleStickerClick}
        title="Toca esta notita"
      >
        <span>{stickerFlipped ? "♡" : "✿"}</span>
        <p>
          {stickerFlipped
            ? "El destino sabe lo que hace."
            : "Qué curioso, ¿verdad?"}
        </p>
      </button>

      <div className="story-stage">
        <section
          className="story-note paper-tilt"
          ref={noteRef}
          style={tiltStyle}
          {...tiltHandlers}
        >
          <div className="story-tape"></div>

          <p className="story-label">01 — EL COMIENZO</p>

          <span className="story-flower">♡</span>

          <h1>Quién lo diría...</h1>

          <p className="story-text">
            Lo curioso es que ya nos conocíamos desde hacía tiempo,
            pero casi no hablábamos.
          </p>

          <p className="story-text story-text-second">
            Quién diría que las cosas cambiarían de una manera
            tan inesperada.
          </p>

          {/* Mini hand-drawn timeline doodle */}
          <div className="story-doodle-timeline" aria-hidden="true">
            <span className="timeline-tag">Antes</span>
            <svg viewBox="0 0 140 24" className="timeline-svg">
              <path
                ref={pathRef}
                d="M4 14 Q 38 4, 70 13 T 136 11"
                fill="none"
                stroke="#c78c88"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeDasharray="4 4"
              />
            </svg>
            <span className="timeline-tag timeline-tag--now">Ahora ♡</span>
          </div>

          <button
            ref={buttonRef}
            className="paper-button"
            onClick={onContinue}
          >
            CONTINUAR <span>→</span>
          </button>

          <span className="story-signature">♡</span>
        </section>

        <div className="story-polaroid-slot" ref={polaroidRef}>
          <PolaroidCard
            src={PERSONALIZE.photos.story.src}
            caption={PERSONALIZE.photos.story.fallbackCaption}
            backNote={PERSONALIZE.photos.story.backNote}
            tapeColor="beige"
          />
        </div>
      </div>

      <div className="story-side-note">
        <span>Hay encuentros que sorprenden.</span>
      </div>
    </main>
  );
}
