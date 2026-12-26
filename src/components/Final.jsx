import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PERSONALIZE } from "../data/personalize";
import { usePaperTilt } from "../hooks/usePaperTilt";
import { soundEngine } from "../utils/soundEngine";

const PETAL_SYMBOLS = ["♡", "✿", "✧", "💗", "❀", "✦"];

function createCelebrationBatch(count = 28) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${Date.now()}-${i}-${Math.random()}`,
    symbol: PETAL_SYMBOLS[i % PETAL_SYMBOLS.length],
    left: `${4 + Math.random() * 92}%`,
    delay: `${(Math.random() * 0.9).toFixed(2)}s`,
    duration: `${(2.8 + Math.random() * 2.1).toFixed(2)}s`,
    size: `${16 + Math.floor(Math.random() * 14)}px`,
    drift: `${Math.round((Math.random() - 0.5) * 110)}px`,
  }));
}

export default function Final({ onReplay, onCelebrate }) {
  const paperRef = useRef(null);
  const questionRef = useRef(null);
  const buttonsRef = useRef(null);
  const responseRef = useRef(null);

  const [answered, setAnswered] = useState(false);
  const [petals, setPetals] = useState([]);
  const [bouquetMissing, setBouquetMissing] = useState(false);

  const { tiltStyle, tiltHandlers } = usePaperTilt(2.5);

  const formattedDate = new Intl.DateTimeFormat("es-PE", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());

  useEffect(() => {
    const animation = gsap.timeline();

    animation
      .fromTo(
        paperRef.current,
        { opacity: 0, y: 60, rotation: -4, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          rotation: -1,
          scale: 1,
          duration: 1.15,
          ease: "power3.out",
        }
      )
      .fromTo(
        questionRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9 },
        "-=0.4"
      )
      .fromTo(
        buttonsRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.75 },
        "-=0.3"
      );

    return () => animation.kill();
  }, []);

  useEffect(() => {
    if (!answered || !responseRef.current) return;
    const tween = gsap.fromTo(
      responseRef.current,
      { opacity: 0, y: 18, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "power3.out" }
    );
    return () => tween.kill();
  }, [answered]);

  const launchPetals = () => {
    const batch = createCelebrationBatch(30);
    setPetals((prev) => [...prev.slice(-30), ...batch]);
    window.setTimeout(() => {
      setPetals((prev) =>
        prev.filter((item) => !batch.some((b) => b.id === item.id))
      );
    }, 5200);
  };

  const handleAnswer = () => {
    setAnswered(true);
    onCelebrate?.();
    launchPetals();
  };

  const handleMorePetals = () => {
    soundEngine.playSparkle(3);
    launchPetals();
  };

  return (
    <main className="paper-screen final-screen">
      {/* Falling hearts & petals celebration */}
      <div className="celebration-rain" aria-hidden="true">
        {petals.map((petal) => (
          <span
            key={petal.id}
            className="celebration-petal"
            style={{
              left: petal.left,
              fontSize: petal.size,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
              "--drift": petal.drift,
            }}
          >
            {petal.symbol}
          </span>
        ))}
      </div>

      <p className="paper-caption">UNA ÚLTIMA COSA...</p>

      <section
        className="final-paper paper-tilt"
        ref={paperRef}
        style={tiltStyle}
        {...tiltHandlers}
      >
        <div className="final-tape"></div>

        <span className="final-top-heart">♡</span>

        <p className="final-label">
          PARA {PERSONALIZE.fullRecipientName.toUpperCase()}
        </p>

        {!answered ? (
          <>
            <div className="final-divider">
              <span>✧</span>
            </div>

            <div ref={questionRef}>
              <h1>¿Quieres ser mi enamorada?</h1>

              <p className="final-message">
                Me gustaría seguir compartiendo momentos contigo y descubrir
                todo lo bonito que puede venir.
              </p>
            </div>

            <div className="final-buttons" ref={buttonsRef}>
              <button className="final-yes-button" onClick={handleAnswer}>
                Sí ❤️
              </button>

              <button
                className="final-yes-button final-second-button"
                onClick={handleAnswer}
              >
                ¡Claro que sí! 💗
              </button>
            </div>
          </>
        ) : (
          <div className="final-response" ref={responseRef}>
            {!bouquetMissing ? (
              <img
                src={PERSONALIZE.photos.final.src}
                alt={PERSONALIZE.photos.final.alt}
                className="final-bouquet-img"
                onError={() => setBouquetMissing(true)}
              />
            ) : (
              <span className="final-response-heart">♡</span>
            )}

            <h1>¡Entonces comienza algo bonito!</h1>
            <p>
              Gracias por darme esta oportunidad, {PERSONALIZE.recipientName}.
              Me hace mucha ilusión lo que viene para nosotros.
            </p>

            <div className="final-keepsake">
              <span className="keepsake-stamp">OFICIAL ♡</span>
              <span className="keepsake-date">{formattedDate}</span>
            </div>

            <div className="final-actions">
              <button
                type="button"
                className="final-mini-btn"
                onClick={handleMorePetals}
              >
                Lanzar más pétalos ✨
              </button>
              <button
                type="button"
                className="final-mini-btn final-mini-btn--ghost"
                onClick={onReplay}
              >
                Volver a leer ↺
              </button>
            </div>
          </div>
        )}

        <span className="final-signature">Con mucho cariño ♡</span>
      </section>

      <span className="final-decoration final-decoration-one" aria-hidden="true">
        ✿
      </span>
      <span className="final-decoration final-decoration-two" aria-hidden="true">
        ♡
      </span>
      <span className="final-decoration final-decoration-three" aria-hidden="true">
        ✧
      </span>
    </main>
  );
}
