import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import PolaroidCard from "./PolaroidCard";
import { PERSONALIZE } from "../data/personalize";
import { usePaperTilt } from "../hooks/usePaperTilt";

const MOMENT_CHIPS = [
  {
    id: "platicas",
    label: "Nuestras pláticas",
    icon: "✉",
    note: "Contigo las horas se sienten cortas y cada conversación deja una sonrisa.",
  },
  {
    id: "sonrisas",
    label: "Tu sonrisa",
    icon: "✿",
    note: "Tienes esa luz bonita capaz de mejorar incluso el día más cansado.",
  },
  {
    id: "compania",
    label: "Tu compañía",
    icon: "♡",
    note: "Estar cerca de ti se siente tan natural, tranquilo y especial a la vez.",
  },
];

export default function Moments({ onContinue }) {
  const paperRef = useRef(null);
  const collageRef = useRef(null);
  const smallNoteRef = useRef(null);
  const buttonRef = useRef(null);

  const [activeMoment, setActiveMoment] = useState(null);
  const { tiltStyle, tiltHandlers } = usePaperTilt(2.5);

  useEffect(() => {
    const animation = gsap.timeline();

    animation
      .fromTo(
        collageRef.current,
        { opacity: 0, y: 30, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.9,
          ease: "back.out(1.4)",
        }
      )
      .fromTo(
        paperRef.current,
        { opacity: 0, y: 40, rotation: -4 },
        {
          opacity: 1,
          y: 0,
          rotation: -1.5,
          duration: 1.0,
          ease: "power3.out",
        },
        "-=0.5"
      )
      .fromTo(
        smallNoteRef.current,
        { opacity: 0, y: 18, rotation: 7 },
        {
          opacity: 1,
          y: 0,
          rotation: 4,
          duration: 0.75,
          ease: "back.out(1.5)",
        },
        "-=0.4"
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.2"
      );

    return () => animation.kill();
  }, []);

  const handleSelectChip = (chip) => {
    setActiveMoment((prev) => (prev?.id === chip.id ? null : chip));
  };

  return (
    <main className="paper-screen moments-screen">
      <p className="paper-caption moments-caption">Y ASÍ COMENZÓ TODO...</p>

      <div className="moments-stage">
        {/* Dual decorated Polaroid collage: Ella & Yo */}
        <div className="dual-polaroid-collage" ref={collageRef}>
          <div className="collage-thread" aria-hidden="true">
            <svg viewBox="0 0 240 40" className="collage-thread-svg">
              <path
                d="M12 24 Q 120 4, 228 24"
                fill="none"
                stroke="#c78c88"
                strokeWidth="1.6"
                strokeDasharray="5 5"
              />
            </svg>
            <span className="collage-heart-pin">♡</span>
          </div>

          <div className="collage-item collage-item--her">
            <PolaroidCard
              src={PERSONALIZE.photos.her.src}
              caption={PERSONALIZE.photos.her.caption}
              backNote={PERSONALIZE.photos.her.backNote}
              tapeColor="rose"
              compact
            />
          </div>

          <div className="collage-item collage-item--me">
            <PolaroidCard
              src={PERSONALIZE.photos.me.src}
              caption={PERSONALIZE.photos.me.caption}
              backNote={PERSONALIZE.photos.me.backNote}
              tapeColor="beige"
              compact
            />
          </div>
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
            Hace un par de semanas empezamos a compartir momentos, pláticas y
            risas que se quedaron conmigo.
          </p>

          <p className="moments-text moments-second">
            No estaba planeado, pero debo admitir que me encanta cómo empezó
            todo entre tú y yo.
          </p>

          <div
            className="moments-chips"
            role="group"
            aria-label="Pequeños detalles"
          >
            {MOMENT_CHIPS.map((chip) => {
              const isOpen = activeMoment?.id === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  className={`moment-chip ${isOpen ? "is-open" : ""}`}
                  onClick={() => handleSelectChip(chip)}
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
