interface Props {
  x: number;
  y: number;
  a: number;
  h: number;
  arriba: string;
  izquierda: string;
  derecha: string;
}

// Cubo isométrico 2:1. (x, y) es el centro de la cara superior; a es la mitad del ancho y h la altura.
export function Cubo({ x, y, a, h, arriba, izquierda, derecha }: Props) {
  const b = a / 2;
  return (
    <g>
      <polygon points={`${x - a},${y} ${x},${y + b} ${x},${y + b + h} ${x - a},${y + h}`} fill={izquierda} />
      <polygon points={`${x},${y + b} ${x + a},${y} ${x + a},${y + h} ${x},${y + b + h}`} fill={derecha} />
      <polygon points={`${x},${y - b} ${x + a},${y} ${x},${y + b} ${x - a},${y}`} fill={arriba} />
    </g>
  );
}
