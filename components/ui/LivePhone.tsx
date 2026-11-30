import { useState } from "react";
import { asset } from "../../lib/site";

/**
 * A real phone, live in the page: Vetro's embedded Android (?embed=1) in an
 * iframe. It loads only when asked, since the first start downloads the
 * phone (about 0.7 GB); until then a screenshot of what it will show.
 */
export default function LivePhone({ src, poster, label, note, alt }: { src: string; poster: string; label: string; note: string; alt: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="live">
      <div className="live__phone">
        {on ? (
          <iframe src={src} title={alt} allow="fullscreen" />
        ) : (
          <button type="button" className="live__poster" onClick={() => setOn(true)}>
            <img src={asset(poster)} alt={alt} width={360} height={680} loading="lazy" />
            <span className="live__play">
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
              </svg>
              {label}
            </span>
          </button>
        )}
      </div>
      <p className="live__note">{note}</p>
    </div>
  );
}
