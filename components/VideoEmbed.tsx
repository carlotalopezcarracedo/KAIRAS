import React, { useState } from 'react';
import { Play } from 'lucide-react';
import { pushEvent } from '../lib/cta';

type VideoEmbedProps = {
  youtubeId: string;
  title: string;
  poster: string;
  posterAlt: string;
  durationLabel: string;
  startSeconds?: number;
  pressId: string;
  outlet: string;
  eager?: boolean;
};

function formatTimestamp(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const pad = (n: number) => n.toString().padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

// Reproductor «clic para cargar»: hasta que la persona pulsa «Reproducir» no se
// hace ninguna petición a YouTube (ni scripts, ni cookies, ni miniaturas). Después
// se usa youtube-nocookie.com, el modo de privacidad mejorada de YouTube.
const VideoEmbed: React.FC<VideoEmbedProps> = ({
  youtubeId,
  title,
  poster,
  posterAlt,
  durationLabel,
  startSeconds,
  pressId,
  outlet,
  eager = false,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const startLabel = startSeconds ? formatTimestamp(startSeconds) : null;

  const params = new URLSearchParams({ autoplay: '1', rel: '0', modestbranding: '1' });
  if (startSeconds) params.set('start', String(startSeconds));
  const src = `https://www.youtube-nocookie.com/embed/${youtubeId}?${params.toString()}`;

  const handlePlay = () => {
    setIsLoaded(true);
    pushEvent('press_video_play', { press_id: pressId, outlet });
  };

  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
        {isLoaded ? (
          <iframe
            src={src}
            title={title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={handlePlay}
            className="group absolute inset-0 h-full w-full cursor-pointer"
            aria-label={`Reproducir el vídeo «${title}»${startLabel ? `, desde el minuto ${startLabel}` : ` (${durationLabel})`}. Se cargará desde YouTube.`}
          >
            <img
              src={poster}
              alt={posterAlt}
              width={1280}
              height={720}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden="true" />
            <span
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-cyber-purple/90 text-white shadow-lg shadow-cyber-purple/30 ring-4 ring-white/10 transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110 sm:h-20 sm:w-20"
              aria-hidden="true"
            >
              <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" />
            </span>
            <span
              className="absolute bottom-3 right-3 rounded-full bg-black/75 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-white"
              aria-hidden="true"
            >
              {startLabel ? `Desde ${startLabel}` : durationLabel}
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-xs leading-5 text-slate-400">
        {startLabel && `Grabación completa del seminario (${durationLabel}); el reproductor empieza en esta charla, en el ${startLabel}. `}
        Al pulsar «Reproducir», el vídeo se carga desde YouTube en modo de privacidad mejorada.
      </p>
    </div>
  );
};

export default VideoEmbed;
