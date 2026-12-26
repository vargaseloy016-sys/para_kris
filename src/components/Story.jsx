import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import PolaroidCard from "./PolaroidCard";
import { PERSONALIZE } from "../data/personalize";
import { usePaperTilt } from "../hooks/usePaperTilt";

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
        { opacity: 0, y: 40, rotation: 3 },
        {
          opacity: 1,
          y: 0,
          rotation: 1.5,
          duration: 1.0,
          ease: "power3.out",
        }
      )
      .fromTo(
        stickerRef.current,
        { opacity: 0, scale: 0.75, rotation: -10 },
        {
          opacity: 1,
          scale: 1,
          rotation: -4,
          duration: 0.65,
          ease: "back.out(1.7)",
        },
        "-=0.45"
      )
      .fromTo(
        polaroidRef.current,
        { opacity: 0, y: 24, rotation: 8 },
        {
          opacity: 1,
          y: 0,
          rotation: 4,
          duration: 0.8,
          ease: "back.out(1.4)",
        },
        "-=0.4"
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.25"
      );

    if (pathRef.current) {
      const length = pathRef.current.getTotalLength();
      gsap.fromTo(
        pathRef.current,
        { strokeDasharray: length, strokeDashoffset: length },
        { strokeDashoffset: 0, duration: 1.4, delay: 0.5, ease: "power2.out" }
      );
    }

    return () => animation.kill();
  }, []);

  return (
    <main className="paper-screen story-paper-screen">
      <p className="paper-caption">UN PEQUEÑO RECUERDO</p>

      <button
        type="button"
        className={`story-sticker story-sticker--interactive ${
          stickerFlipped ? "is-flipped" : ""
        }`}
        ref={stickerRef}
        onClick={() => setStickerFlipped((prev) => !prev)}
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
            Lo curioso es que ya nos conocíamos desde hacía tiempo, aunque
            nuestros caminos apenas se cruzaban.
          </p>

          <p className="story-text story-text-second">
            Quién diría que, sin darnos cuenta, todo empezaría a cambiar de la
            manera más bonita e inesperada.
          </p>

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
