import { Cubo } from "./Cubo";
import { DegradadosOro } from "./DegradadosOro";
import { Moneda } from "./Moneda";

// Barras isométricas que crecen hacia el nivel Oro: representa el tablero de gestión del panel.
const BARRAS = [
  { x: 155, y: 365, h: 70 },
  { x: 215, y: 335, h: 115 },
  { x: 275, y: 305, h: 165 },
  { x: 335, y: 275, h: 225 },
];

export function IlustracionPanel({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 500" className={className} role="img" aria-label="Barras de crecimiento sobre una plataforma con monedas doradas">
      <defs>
        <DegradadosOro />
        <linearGradient id="pIzq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14564a" />
          <stop offset="1" stopColor="#0a2e28" />
        </linearGradient>
        <linearGradient id="pDer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f7563" />
          <stop offset="1" stopColor="#10443a" />
        </linearGradient>
        <linearGradient id="pArriba" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f9a84" />
          <stop offset="1" stopColor="#2a6d5d" />
        </linearGradient>
        <linearGradient id="pBaseArriba" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#173f37" />
          <stop offset="1" stopColor="#0f2b26" />
        </linearGradient>
        <radialGradient id="pResplandor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#d4af5f" stopOpacity="0.35" />
          <stop offset="1" stopColor="#d4af5f" stopOpacity="0" />
        </radialGradient>
        <filter id="pDesenfoque"><feGaussianBlur stdDeviation="10" /></filter>
      </defs>

      <ellipse cx="270" cy="250" rx="240" ry="200" fill="url(#pResplandor)" />
      <g transform="translate(0 40)">
        <ellipse cx="270" cy="440" rx="190" ry="40" fill="#000" opacity="0.35" filter="url(#pDesenfoque)" />
        <Cubo x={260} y={330} a={190} h={24} arriba="url(#pBaseArriba)" izquierda="#0a2420" derecha="#0d302a" />
        <polygon points="260,235 450,330 260,425 70,330" fill="none" stroke="#d4af5f" strokeOpacity="0.35" strokeWidth="1.5" />

        {[...BARRAS].reverse().map(({ x, y, h }, indice) => {
          const esUltima = indice === 0;
          return (
            <Cubo
              key={x}
              x={x}
              y={y - h}
              a={34}
              h={h}
              arriba={esUltima ? "url(#oroTapa)" : "url(#pArriba)"}
              izquierda={esUltima ? "#a8812f" : "url(#pIzq)"}
              derecha={esUltima ? "#c9a24a" : "url(#pDer)"}
            />
          );
        })}

        <g className="flota">
          <Moneda x={400} y={90} r={40} grosor={14} />
          <path d="M400 76 l5 10 11 1.5 -8 8 2 11 -10 -5.5 -10 5.5 2 -11 -8 -8 11 -1.5z" fill="#0b2622" opacity="0.8" />
        </g>
        <g className="flota" style={{ animationDelay: "-3s" }}>
          <Moneda x={95} y={190} r={24} grosor={9} />
        </g>
      </g>

      <path className="destello" d="M70 90 l5 14 14 5 -14 5 -5 14 -5 -14 -14 -5 14 -5z" fill="#e4c987" />
      <path className="destello" style={{ animationDelay: "1.2s" }} d="M455 230 l3.5 10 10 3.5 -10 3.5 -3.5 10 -3.5 -10 -10 -3.5 10 -3.5z" fill="#e4c987" />
    </svg>
  );
}
