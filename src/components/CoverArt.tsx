import React from 'react';

export type CoverTheme = 'alexandria' | 'hilltop' | 'negan';

interface CoverArtProps {
  title: string;
  storyId: string;
  theme: CoverTheme;
  className?: string;
}

/**
 * Componente que gera capas ilustradas determinísticas usando SVG e CSS.
 * Estética: Graphic Novel / Dark Anime.
 */
export const CoverArt: React.FC<CoverArtProps> = ({ title, storyId, theme, className = "" }) => {
  // Cores baseadas no tema - Agora todas tendendo ao preto/escuro
  const getThemeColors = () => {
    switch (theme) {
      case 'alexandria':
        return {
          bg: ['#000000', '#1a1a1a'],
          accent: '#8b0000', // Vermelho sangue seco
          shapes: '#333333'
        };
      case 'hilltop':
        return {
          bg: ['#000000', '#0f1410'],
          accent: '#2d5a27', // Verde escuro podre
          shapes: '#222222'
        };
      case 'negan':
        return {
          bg: ['#000000', '#1a0505'],
          accent: '#ff0000', // Vermelho sangue vivo
          shapes: '#111111'
        };
      default:
        return {
          bg: ['#000000', '#111111'],
          accent: '#444444',
          shapes: '#000000'
        };
    }
  };

  const colors = getThemeColors();
  const filterId = `noise-${storyId}`;
  const gradId = `grad-${storyId}`;

  // Elementos SVG Reutilizáveis
  const Skull = ({ x, y, scale = 1, opacity = 1 }: any) => (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <path d="M0 -40 C-30 -40 -45 -10 -45 20 C-45 50 -30 70 -20 75 L-20 100 L20 100 L20 75 C30 70 45 50 45 20 C45 -10 30 -40 0 -40 Z" fill="#cccccc" />
      <circle cx="-15" cy="10" r="12" fill="black" />
      <circle cx="15" cy="10" r="12" fill="black" />
      <path d="M-5 35 L0 25 L5 35 Z" fill="black" />
      <rect x="-15" y="80" width="30" height="5" fill="black" />
      <rect x="-10" y="80" width="2" height="15" fill="black" />
      <rect x="0" y="80" width="2" height="15" fill="black" />
      <rect x="10" y="80" width="2" height="15" fill="black" />
    </g>
  );

  const Machete = ({ x, y, rotate = 0, scale = 1 }: any) => (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Lâmina */}
      <path d="M0 0 L200 0 L220 20 L200 40 L0 40 Z" fill="#999" stroke="#666" />
      {/* Cabo */}
      <rect x="-40" y="5" width="40" height="30" rx="5" fill="#4a3728" />
      {/* Sangue na lâmina */}
      <path d="M150 0 L200 0 L215 15 L180 40 L140 40 Z" fill="#8b0000" opacity="0.6" />
    </g>
  );

  const Revolver = ({ x, y, rotate = 0, scale = 1 }: any) => (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 L120 0 L120 30 L60 30 L60 80 L20 80 L20 30 L0 30 Z" fill="#333" />
      <circle cx="45" cy="25" r="15" fill="#222" />
      <rect x="0" y="5" width="60" height="10" fill="#444" />
    </g>
  );

  const BloodSplatter = ({ x, y, scale = 1 }: any) => (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity="0.7">
      <circle cx="0" cy="0" r="10" fill="#8b0000" />
      <circle cx="15" cy="10" r="5" fill="#8b0000" />
      <circle cx="-10" cy="15" r="7" fill="#8b0000" />
      <path d="M0 0 L20 30 M0 0 L-10 40 M0 0 L30 -10" stroke="#8b0000" strokeWidth="3" strokeLinecap="round" />
    </g>
  );

  return (
    <div className={`relative overflow-hidden bg-black aspect-[3/4] ${className}`}>
      <svg
        viewBox="0 0 300 400"
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id={filterId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer>
              <feFuncR type="linear" slope="0.1" />
              <feFuncG type="linear" slope="0.1" />
              <feFuncB type="linear" slope="0.1" />
            </feComponentTransfer>
          </filter>

          <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={colors.bg[1]} />
            <stop offset="100%" stopColor={colors.bg[0]} />
          </linearGradient>

          <radialGradient id="vignette">
            <stop offset="40%" stopColor="transparent" />
            <stop offset="100%" stopColor="black" stopOpacity="0.9" />
          </radialGradient>
        </defs>

        {/* Fundo */}
        <rect width="300" height="400" fill={`url(#${gradId})`} />

        {/* Elementos Visuais por Tema */}
        {theme === 'alexandria' && (
          <g>
            <BloodSplatter x={50} y={50} scale={0.8} />
            <Skull x={150} y={200} scale={1.2} opacity={0.3} />
            <Machete x={50} y={300} rotate={25} scale={0.7} />
            <rect x="0" y="350" width="300" height="50" fill="#111" />
            <path d="M0 350 L300 350" stroke="#444" strokeWidth="2" strokeDasharray="10 5" />
          </g>
        )}

        {theme === 'hilltop' && (
          <g>
            <Revolver x={180} y={100} rotate={-15} scale={0.8} />
            <BloodSplatter x={220} y={280} scale={1.2} />
            <Skull x={80} y={320} scale={0.6} opacity={0.5} />
            <path d="M100 0 L150 400 M200 0 L150 400" stroke="#222" strokeWidth="40" fill="none" />
          </g>
        )}

        {theme === 'negan' && (
          <g>
            <Skull x={150} y={150} scale={1.5} opacity={0.2} />
            <BloodSplatter x={150} y={350} scale={2} />
            <g transform="rotate(15 150 200)">
              <path d="M140 50 L160 50 L170 300 L130 300 Z" fill="#222" />
              <path d="M135 80 L165 90 M138 110 L168 120 M141 140 L171 150" stroke="#ff0000" strokeWidth="1.5" />
            </g>
            <Machete x={200} y={50} rotate={110} scale={0.5} />
          </g>
        )}

        {/* Vinheta */}
        <rect width="300" height="400" fill="url(#vignette)" />

        {/* Camada de Grão (Noise) */}
        <rect width="300" height="400" filter={`url(#${filterId})`} opacity="0.5" style={{ mixBlendMode: 'overlay' }} />
      </svg>
    </div>
  );
};
