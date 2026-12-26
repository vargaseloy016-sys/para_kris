import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePaperTilt } from "../hooks/usePaperTilt";

export default function Welcome({ onContinue }) {
  const [opened, setOpened] = useState(false);
  const [noteFlipped, setNoteFlipped] = useState(false);

  const envelopeRef = useRef(null);
  const flapRef = useRef(null);
  const sealRef = useRef(null);
  const noteRef = useRef(null);
  const buttonRef = useRef(null);
  const floatingRef = useRef(null);

  const { tiltStyle, tiltHandlers } = usePaperTilt(3.5);

  useEffect(() => {
    if (opened) return;
    const tl = gsap.timeline();
    tl.fromTo(
      envelopeRef.current,
      { opacity: 0, y: 36, scale: 0.94, rotation: -3 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotation: -1.5,
        duration: 1.0,
        ease: "power3.out",
      }
    );
    return () => tl.kill();
  }, [opened]);

  useEffect(() => {
    if (!opened) return;
    const animation = gsap.timeline();

    animation
      .fromTo(
        noteRef.current,
        { opacity: 0, y: 50, rotation: -5, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          rotation: -1.5,
          scale: 1,
          duration: 1.05,
          ease: "power3.out",
        }
      )
      .fromTo(
        buttonRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6 },
        "-=0.3"
      )
      .fromTo(
        floatingRef.current,
        { opacity: 0, y: 18, rotation: 8 },
        { opacity: 1, y: 0, rotation: 4, duration: 0.7, ease: "back.out(1.5)" },
        "-=0.25"
      );

    return () => animation.kill();
  }, [opened]);

  const handleOpen = () => {
    if (opened) return;

    const tl = gsap.timeline({
      onComplete: () => setOpened(true),
    });

    tl.to(sealRef.current, {
      scale: 1.25,
      opacity: 0,
      duration: 0.32,
      ease: "back.in(1.7)",
    })
      .to(
        flapRef.current,
        {
          rotateX: 180,
          duration: 0.5,
          ease: "power2.inOut",
        },
        "-=0.12"
      )
      .to(
        envelopeRef.current,
        {
          y: 30,
          opacity: 0,
          scale: 0.96,
          duration: 0.4,
          ease: "power2.in",
        },
        "-=0.12"
      );
  };

  return (
    <main className="paper-screen welcome-screen">
      <div className="paper-decoration decoration-one" aria-hidden="true">
        ♡
      </div>
      <div className="paper-decoration decoration-two" aria-hidden="true">
        ✿
      </div>
      <div className="paper-decoration decoration-three" aria-hidden="true">
        ♡
      </div>

      <div className="paper-caption">UNA PEQUEÑA NOTA PARA TI</div>

      {!opened ? (
        <div className="envelope-stage" ref={envelopeRef}>
          <button
            type="button"
            className="envelope-card"
            onClick={handleOpen}
            aria-label="Abrir la carta para Kris"
          >
            <div className="envelope-sprig" aria-hidden="true">
              ✿
            </div>

            <div className="envelope-flap" ref={flapRef} aria-hidden="true" />
            <div className="envelope-pocket" aria-hidden="true" />

            <div className="envelope-front-text">
              <span className="envelope-to">SOBRE SELLADO</span>
              <strong>Ábreme ♡</strong>
            </div>

            <div className="wax-seal" ref={sealRef}>
              <span>♡</span>
            </div>

            <p className="envelope-hint">Toca el sello para abrirla ✧</p>
          </button>
        </div>
      ) : (
        <>
          <section
            className="main-note paper-tilt"
            ref={noteRef}
            style={tiltStyle}
            {...tiltHandlers}
          >
            <div className="tape"></div>

            <span className="note-heart">♡</span>

            <p className="note-small">00 — UN DETALLE</p>

            <h1>Hola, Kris...</h1>

            <p className="note-message">
              Hoy quise preparar algo distinto,
              <br />
              hecho con calma y pensando en ti.
            </p>

            <div className="note-divider">
              <span>♡</span>
            </div>

            <button
              ref={buttonRef}
              className="paper-button"
              onClick={onContinue}
            >
              CONTINUAR <span>→</span>
            </button>

            <span className="note-signature">Con cariño ♡</span>
          </section>

          <button
            type="button"
            ref={floatingRef}
            className={`floating-note floating-note--interactive ${
              noteFlipped ? "is-revealed" : ""
            }`}
            onClick={() => setNoteFlipped((prev) => !prev)}
            title="Toca esta notita"
          >
            {!noteFlipped ? (
              <>
                <span>Un detalle especial...</span>
                <span>✧</span>
              </>
            ) : (
              <>
                <span>Hecho pensando en ti</span>
                <span>♡</span>
              </>
            )}
          </button>
        </>
      )}
    </main>
  );
}
