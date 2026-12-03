import { Cubo } from "./Cubo";
import { DegradadosOro } from "./DegradadosOro";
import { Moneda } from "./Moneda";

function estrella(cx: number, cy: number, mayor: number, menor: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const angulo = -Math.PI / 2 + (i * Math.PI) / 5;
    const radio = i % 2 ? menor : mayor;
    return `${(cx + radio * Math.cos(angulo)).toFixed(1)},${(cy + radio * Math.sin(angulo)).toFixed(1)}`;
  }).join(" ");
}

// Regalo con listón dorado, medalla y monedas: representa lo que el cliente gana y canjea.
export function IlustracionPortal({ className = "" }: { className?: string }) {
  const x = 205;
  const y = 215;
  const a = 90;
  const b = a / 2;
  const h = 110;
  const franja = (t1: number, t2: number, desde: [number, number], haciaX: number, haciaY: number) =>
    `${desde[0] + haciaX * t1},${desde[1] + haciaY * t1} ${desde[0] + haciaX * t2},${desde[1] + haciaY * t2}`;

  return (
    <svg viewBox="0 0 520 500" className={className} role="img" aria-label="Caja de regalo, medalla y monedas doradas">
      <defs>
        <DegradadosOro />
        <linearGradient id="gIzq" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14564a" />
          <stop offset="1" stopColor="#0a2e28" />
        </linearGradient>
        <linearGradient id="gDer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1f7563" />
          <stop offset="1" stopColor="#10443a" />
        </linearGradient>
        <linearGradient id="gArriba" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3f9a84" />
          <stop offset="1" stopColor="#2a6d5d" />
        </linearGradient>
        <radialGradient id="medalla" cx="0.35" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#fbefc6" />
          <stop offset="0.55" stopColor="#d4af5f" />
          <stop offset="1" stopColor="#9f7a2e" />
        </radialGradient>
        <radialGradient id="gResplandor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#e4c987" stopOpacity="0.4" />
          <stop offset="1" stopColor="#e4c987" stopOpacity="0" />
        </radialGradient>
        <filter id="gDesenfoque"><feGaussianBlur stdDeviation="10" /></filter>
      </defs>

      <ellipse cx="260" cy="260" rx="250" ry="220" fill="url(#gResplandor)" />
      <ellipse cx="270" cy="450" rx="220" ry="34" fill="#000" opacity="0.3" filter="url(#gDesenfoque)" />

      <g className="flota">
        <Cubo x={x} y={y} a={a} h={h} arriba="url(#gArriba)" izquierda="url(#gIzq)" derecha="url(#gDer)" />
        {/* Listón: una franja por cada cara visible, alineadas en las aristas. */}
        <polygon fill="url(#oroTapa)" points={`${franja(0.4, 0.6, [x - a, y], a, b)} ${x - a + a * 0.6},${y + b * 0.6 + h} ${x - a + a * 0.4},${y + b * 0.4 + h}`} />
        <polygon fill="#b8913a" points={`${franja(0.4, 0.6, [x, y + b], a, -b)} ${x + a * 0.6},${y + b - b * 0.6 + h} ${x + a * 0.4},${y + b - b * 0.4 + h}`} />
        <polygon fill="#e4c987" points={`${x - a + a * 0.4},${y + b * 0.4} ${x - a + a * 0.6},${y + b * 0.6} ${x + a * 0.6},${y - b + b * 0.6} ${x + a * 0.4},${y - b + b * 0.4}`} />
        <polygon fill="#f0dfb2" points={`${x - a + a * 0.4},${y - b * 0.4} ${x - a + a * 0.6},${y - b * 0.6} ${x + a * 0.6},${y + b - b * 0.6} ${x + a * 0.4},${y + b - b * 0.4}`} />
        <ellipse cx={x - 24} cy={y - b - 4} rx="26" ry="13" transform={`rotate(-28 ${x - 24} ${y - b - 4})`} fill="none" stroke="#e4c987" strokeWidth="9" />
        <ellipse cx={x + 24} cy={y - b - 4} rx="26" ry="13" transform={`rotate(28 ${x + 24} ${y - b - 4})`} fill="none" stroke="#d4af5f" strokeWidth="9" />
        <circle cx={x} cy={y - b + 2} r="9" fill="#f0dfb2" />
      </g>

      <g className="flota" style={{ animationDelay: "-2.5s" }}>
        <polygon points="330,226 364,226 394,340 360,340" fill="#0f3a33" />
        <polygon points="376,226 410,226 380,340 346,340" fill="#1f5f52" />
        <circle cx="370" cy="345" r="74" fill="url(#medalla)" />
        <circle cx="370" cy="345" r="58" fill="none" stroke="#9f7a2e" strokeOpacity="0.6" strokeWidth="3" />
        <circle cx="370" cy="345" r="48" fill="#e4c987" opacity="0.55" />
        <polygon points={estrella(370, 347, 30, 13)} fill="#0b2622" />
      </g>

      {[0, 1, 2, 3].map((i) => (
        <Moneda key={i} x={118} y={425 - i * 15} r={52} grosor={12} />
      ))}

      <path className="destello" d="M85 120 l5 14 14 5 -14 5 -5 14 -5 -14 -14 -5 14 -5z" fill="#f0dfb2" />
      <path className="destello" style={{ animationDelay: "1.4s" }} d="M455 150 l4 11 11 4 -11 4 -4 11 -4 -11 -11 -4 11 -4z" fill="#e4c987" />
    </svg>
  );
}
