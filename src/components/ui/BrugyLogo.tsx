// components/ui/BrugyLogo.tsx
// Logo de Brugy: constelacion Osa Mayor con estrella verde en esquina superior

import Svg, { Circle, ClipPath, Defs, G, Line, Rect } from 'react-native-svg';

interface BrugyLogoProps {
  size?: number;
}

export function BrugyLogo({ size = 80 }: BrugyLogoProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Defs>
        <ClipPath id="brugy-clip">
          <Rect width="48" height="48" rx="13" />
        </ClipPath>
      </Defs>

      {/* Fondo purpura */}
      <Rect width="48" height="48" rx="13" fill="#7F77DD" />

      <G clipPath="url(#brugy-clip)">
        {/* Lineas de la constelacion */}
        <Line
          x1="37" y1="10" x2="26" y2="22"
          stroke="#5DD6F0" strokeWidth="1"
          opacity="0.45" strokeLinecap="round"
        />
        <Line
          x1="26" y1="22" x2="13" y2="29"
          stroke="#5DD6F0" strokeWidth="1"
          opacity="0.45" strokeLinecap="round"
        />
        <Line
          x1="13" y1="29" x2="21" y2="41"
          stroke="#5DD6F0" strokeWidth="1"
          opacity="0.45" strokeLinecap="round"
        />

        {/* Estrellas azul hielo: distintos tamanos */}
        <Circle cx="26" cy="22" r="4" fill="#5DD6F0" />
        <Circle cx="13" cy="29" r="2.5" fill="#5DD6F0" />
        <Circle cx="21" cy="41" r="4.5" fill="#5DD6F0" />

        {/* Estrella verde: TU — la mas grande, esquina superior */}
        <Circle cx="37" cy="10" r="6.5" fill="#97C459" />
      </G>
    </Svg>
  );
}