import { useEffect, useState } from "react";

const FLOATING_MOTES = [
  { id: 1, left: "8%", top: "18%", size: 6, delay: "0s", duration: "11s", symbol: "✧" },
  { id: 2, left: "16%", top: "72%", size: 11, delay: "1.5s", duration: "14s", symbol: "♡" },
  { id: 3, left: "28%", top: "12%", size: 8, delay: "3s", duration: "13s", symbol: "•" },
  { id: 4, left: "74%", top: "16%", size: 12, delay: "0.8s", duration: "12s", symbol: "✿" },
  { id: 5, left: "86%", top: "68%", size: 7, delay: "2.4s", duration: "15s", symbol: "✦" },
  { id: 6, left: "91%", top: "28%", size: 10, delay: "4.2s", duration: "12s", symbol: "♡" },
  { id: 7, left: "63%", top: "82%", size: 7, delay: "1.1s", duration: "16s", symbol: "•" },
  { id: 8, left: "38%", top: "86%", size: 10, delay: "3.7s", duration: "13s", symbol: "✧" },
];

const SPARKLE_SYMBOLS = ["♡", "✧", "✿", "✦"];

export default function AmbientLayer({
  screen,
  maxReached,
  onSelectScreen,
  musicState,
  onToggleMusic,
}) {
  const [bursts, setBursts] = useState([]);
  const isLightTheme = screen === 2;

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (event.target.closest("button, a, [data-no-burst='true']")) return;

      const id = Date.now() + Math.random();
      const symbol =
        SPARKLE_SYMBOLS[Math.floor(Math.random() * SPARKLE_SYMBOLS.length)];

      setBursts((prev) => [
        ...prev.slice(-12),
        {
          id,
          x: event.clientX,
          y: event.clientY,
          symbol,
        },
      ]);

      window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 950);
    };

    window.addEventListener("pointerdown", handlePointerDown);
    return () => window.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  const chapters = [
    { index: 0, label: "Inicio" },
    { index: 1, label: "El comienzo" },
    { index: 2, label: "Momentos" },
    { index: 3, label: "Sorpresa" },
    { index: 4, label: "Para ti" },
  ];

  return (
    <>
      <div
        className={`ambient-motes ${isLightTheme ? "ambient-motes--light" : ""}`}
        aria-hidden="true"
      >
        {FLOATING_MOTES.map((mote) => (
          <span
            key={mote.id}
            className="ambient-mote"
            style={{
              left: mote.left,
              top: mote.top,
              fontSize: `${mote.size + 6}px`,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          >
            {mote.symbol}
          </span>
        ))}
      </div>

      {/* Click / Tap subtle heart & sparkle blooms */}
      <div className="pointer-bursts" aria-hidden="true">
        {bursts.map((burst) => (
          <span
            key={burst.id}
            className="pointer-burst"
            style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
          >
            {burst.symbol}
          </span>
        ))}
      </div>

      {/* Sound toggle pill */}
      <button
        type="button"
        className={`ambient-audio-btn ${isLightTheme ? "is-light" : ""} ${
          musicState.isPlaying ? "is-active" : ""
        }`}
        onClick={onToggleMusic}
        aria-label={
          musicState.isPlaying
            ? "Pausar canción o melodía"
            : "Reproducir canción o melodía"
        }
        title={
          musicState.isPlaying
            ? `Sonando: ${musicState.title}`
            : "Escuchar música de fondo"
        }
      >
        <span className="audio-eq" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="audio-label">
          {musicState.isPlaying ? musicState.title : "Música"}
        </span>
      </button>

      {/* Chapter progress trail */}
      <nav
        className={`chapter-nav ${isLightTheme ? "is-light" : ""}`}
        aria-label="Progreso de la carta"
      >
        {chapters.map((chapter) => {
          const isCurrent = screen === chapter.index;
          const isUnlocked = chapter.index <= maxReached;
          return (
            <button
              key={chapter.index}
              type="button"
              disabled={!isUnlocked}
              onClick={() => onSelectScreen(chapter.index)}
              className={`chapter-dot ${isCurrent ? "is-current" : ""} ${
                isUnlocked ? "is-unlocked" : ""
              }`}
              title={
                isUnlocked
                  ? `Ir a: ${chapter.label}`
                  : `${chapter.label} (aún por descubrir)`
              }
              aria-label={`Capítulo ${chapter.index + 1}: ${chapter.label}`}
            >
              <span>{chapter.index === 4 ? "♡" : ""}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
