export type VideoFormato = 'vertical' | 'quadrado';

export type VideoConfig =
  | {
      tipo: 'mp4';
      src: string;
      poster?: string;
      formato?: VideoFormato;
    }
  | {
      tipo: 'youtube';
      id: string;
      formato?: VideoFormato;
    };

/**
 * Configuração dos três vídeos da página principal:
 * - principal (00:40): vídeo inicial logo abaixo da secção hero
 * - aulas (02:47): secção "Como são feitas as aulas"
 * - programa (00:38): secção "O que vai aprender"
 */
export const videos: Record<'principal' | 'programa' | 'aulas', VideoConfig> = {
  principal: {
    tipo: 'mp4',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-29_at_7.28.05_PM_24e0a774.mp4',
    poster: '/assets/aistudio/poster_principal.jpg',
    formato: 'quadrado',
  },
  aulas: {
    tipo: 'mp4',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-29_at_7.31.56_PM_b0c0582f.mp4',
    poster: '/assets/aistudio/poster_aulas.jpg',
    formato: 'vertical',
  },
  programa: {
    tipo: 'mp4',
    src: '/assets/aistudio/WhatsApp_Video_2026-12-29_at_7.32.25_PM_3cc1864b.mp4',
    poster: '/assets/aistudio/poster_programa.jpg',
    formato: 'vertical',
  },
};
