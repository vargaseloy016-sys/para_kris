import { useState } from "react";
import { soundEngine } from "../utils/soundEngine";

/**
 * Interactive vintage Polaroid card with washi tape, click-to-flip back note,
 * and graceful fallback if a custom photo isn't found.
 */
export default function PolaroidCard({
  src,
  caption,
  backNote,
  tapeColor = "rose",
  className = "",
}) {
  const [flipped, setFlipped] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const handleToggle = () => {
    soundEngine.playSparkle(flipped ? 1 : 3);
    setFlipped((prev) => !prev);
  };

  return (
    <button
      type="button"
      className={`polaroid-card ${flipped ? "is-flipped" : ""} ${className}`}
      onClick={handleToggle}
      aria-label={
        flipped
          ? `Voltear foto: ${caption}`
          : `Ver nota detrás de la foto: ${caption}`
      }
      data-no-burst="true"
    >
      <span className={`polaroid-tape polaroid-tape--${tapeColor}`} aria-hidden="true" />

      <div className="polaroid-inner">
        <div className="polaroid-face polaroid-front">
          <div className="polaroid-photo-wrap">
            {!imgFailed ? (
              <img
                src={src}
                alt={caption}
                className="polaroid-img"
                loading="lazy"
                onError={() => setImgFailed(true)}
              />
            ) : (
              <div className="polaroid-fallback" aria-hidden="true">
                <span>✿</span>
                <small>Un recuerdo nuestro</small>
              </div>
            )}
          </div>
          <p className="polaroid-caption">{caption}</p>
          <span className="polaroid-hint">toca para voltear ↻</span>
        </div>

        <div className="polaroid-face polaroid-back">
          <span className="polaroid-back-heart" aria-hidden="true">
            ♡
          </span>
          <p className="polaroid-back-note">{backNote}</p>
          <span className="polaroid-hint">volver a la foto ↻</span>
        </div>
      </div>
    </button>
  );
}
