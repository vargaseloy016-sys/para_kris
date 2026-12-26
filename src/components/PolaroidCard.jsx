import { useState } from "react";

/**
 * Interactive vintage Polaroid card with washi tape and click-to-flip back note.
 */
export default function PolaroidCard({
  src,
  caption,
  backNote,
  tapeColor = "rose",
  compact = false,
  className = "",
}) {
  const [flipped, setFlipped] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      className={`polaroid-card ${compact ? "polaroid-card--compact" : ""} ${
        flipped ? "is-flipped" : ""
      } ${className}`}
      onClick={() => setFlipped((prev) => !prev)}
      aria-label={
        flipped
          ? `Voltear foto: ${caption}`
          : `Ver nota detrás de la foto: ${caption}`
      }
      data-no-burst="true"
    >
      <span
        className={`polaroid-tape polaroid-tape--${tapeColor}`}
        aria-hidden="true"
      />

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
                <small>{caption}</small>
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
          <span className="polaroid-hint">volver ↻</span>
        </div>
      </div>
    </button>
  );
}
