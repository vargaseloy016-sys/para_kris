import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import PolaroidCard from "./PolaroidCard";
import { PERSONALIZE } from "../data/personalize";
import { usePaperTilt } from "../hooks/usePaperTilt";
import { soundEngine } from "../utils/soundEngine";

const MOMENT_CHIPS = [
  {
    id: "platicas",
    label: "Nuestras pláticas",
    icon: "✉",
    note: "Me encanta cómo se me pasa el tiempo volando cada vez que hablamos.",
  },
  {
    id: "sonrisas",
    label: "Tus sonrisas",
    icon: "✿",
    note: "Tienes esa forma bonita de iluminar cualquier día normal.",
  },
  {
    id: "compania",
    label: "Tu compañía",
    icon: "♡",
    note: "Estar contigo se siente tan tranquilo y especial a la vez.",
  },
];

export default function Moments({ onContinue }) {
  const paperRef = useRef(null);
  const polaroidRef = useRef(null);
  const smallNoteRef = useRef(null);
  const buttonRef = useRef(null);

  const [activeMoment, setActiveMoment] = useState(null);
  const { tiltStyle, tiltHandlers } = usePaperTilt(3);

  useEffect(() => {
    const animation = gsap.timeline();

    animation
      .fromTo(
        paperRef.current,
        { opacity: 0, y: 45, rotation: -5 },
        {
          opacity: 1,
          y: 0,
          rotation: -2,
          duration: 1.05,
          ease: "power3.out",
        }
      )
      .fromTo(
        polaroidRef.current,
        { opacity: 0, x: -30, rotation: -8 },
        {
          opacity: 1,
          x: 0,
          rotation: -5,
          duration: 0.85,
          ease: "back.out(1.4)",
        },
        "-=0.45"
      )
      .fromTo(
        smallNoteRef.current,
        { opacity: 0, x: 30, rotation: 8 },
        {
          opacity: 1,
          x: 0,
          rotation: 5,
          duration: 0.8,
          ease: "back.out(1.5)",
        },
        "-=0.5"
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.65 },
        "-=0.2"
      );

    return () => animation.kill();
  }, []);

  const handleSelectChip = (chip, idx) => {
    soundEngine.playSparkle(idx);
    setActiveMoment((prev) => (prev?.id === chip.id ? null : chip));
  };

  return (
    <main className="paper-screen moments-screen">
      <p className="paper-caption moments-caption">Y ASÍ COMENZÓ TODO...</p>

      <div className="moments-stage">
        <div className="moments-polaroid-slot" ref={polaroidRef}>
          <PolaroidCard
            src={PERSONALIZE.photos.moments.src}
            caption={PERSONALIZE.photos.moments.fallbackCaption}
            backNote={PERSONALIZE.photos.moments.backNote}
            tapeColor="rose"
          />
        </div>

        <section
          className="moments-paper paper-tilt"
          ref={paperRef}
          style={tiltStyle}
          {...tiltHandlers}
        >
          <div className="moments-tape"></div>

          <p className="moments-label">02 — AQUELLOS MOMENTOS</p>

          <span className="moments-heart">♡</span>

          <h1>Y de repente...</h1>

          <p className="moments-text">
            Hace un par de semanas, empezamos a compartir momentos.
          </p>

          <p className="moments-text moments-second">
            No estaba planeado, pero debo admitir que me ha gustado
            mucho cómo empezó todo.
          </p>

          {/* Interactive memory tags */}
          <div className="moments-chips" role="group" aria-label="Pequeños detalles">
            {MOMENT_CHIPS.map((chip, idx) => {
              const isOpen = activeMoment?.id === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  className={`moment-chip ${isOpen ? "is-open" : ""}`}
                  onClick={() => handleSelectChip(chip, idx)}
                >
                  <span>{chip.icon}</span> {chip.label}
                </button>
              );
            })}
          </div>

          {activeMoment ? (
            <p className="moment-chip-reveal" key={activeMoment.id}>
              “{activeMoment.note}”
            </p>
          ) : (
            <div className="moments-divider">✧</div>
          )}

          <button
            ref={buttonRef}
            className="paper-button"
            onClick={onContinue}
          >
            CONTINUAR <span>→</span>
          </button>

          <span className="moments-signature">Con cariño ♡</span>
        </section>
      </div>

      <div className="moments-small-note" ref={smallNoteRef}>
        <span>Lo inesperado</span>
        <strong>a veces es lo más bonito.</strong>
        <span>♡</span>
      </div>

      <div className="moments-decoration" aria-hidden="true">
        ✿
      </div>
    </main>
  );
}
