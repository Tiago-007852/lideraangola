'use client';

import { useState } from 'react';
import type { VideoConfig } from '@/lib/videos';

interface VideoProps {
  video: VideoConfig;
  titulo: string;
  legenda?: string;
  duracao?: string;
}

export default function Video({ video, titulo, legenda, duracao }: VideoProps) {
  const [erro, setErro] = useState(false);
  const formatoClasse = video.formato === 'quadrado' ? 'video-wrap video-quadrado' : 'video-wrap';

  return (
    <figure className={formatoClasse}>
      <div className="video-frame">
        {video.tipo === 'youtube' ? (
          video.id ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
              title={titulo}
              loading="lazy"
              allow="encrypted-media; picture-in-picture"
              allowFullScreen
            />
          ) : null
        ) : erro ? (
          <div className="video-fallback" role="status">
            <p>{titulo}</p>
            <span>Não foi possível carregar este vídeo. Tente novamente mais tarde.</span>
          </div>
        ) : (
          <video
            controls
            playsInline
            preload="metadata"
            poster={video.poster}
            aria-label={titulo}
            onError={() => setErro(true)}
          >
            <source src={video.src} type="video/mp4" />
            O seu navegador não suporta a reprodução de vídeo MP4.
          </video>
        )}
      </div>
      {(legenda || duracao) && (
        <figcaption className="video-caption">
          <strong>{legenda ?? titulo}</strong>
          {duracao && <span className="tabular">{duracao}</span>}
        </figcaption>
      )}
    </figure>
  );
}
