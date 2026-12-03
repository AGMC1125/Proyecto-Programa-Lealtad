interface Props {
  x: number;
  y: number;
  r: number;
  grosor?: number;
}

// Moneda dorada vista en perspectiva; requiere los gradientes oroTapa y oroLado en el <defs> del SVG que la usa.
export function Moneda({ x, y, r, grosor = 12 }: Props) {
  return (
    <g>
      <path d={`M${x - r} ${y} v${grosor} a${r} ${r / 2} 0 0 0 ${2 * r} 0 v${-grosor} z`} fill="url(#oroLado)" />
      <ellipse cx={x} cy={y} rx={r} ry={r / 2} fill="url(#oroTapa)" />
      <ellipse cx={x} cy={y} rx={r * 0.72} ry={r * 0.36} fill="none" stroke="#9f7a2e" strokeOpacity="0.55" strokeWidth="2" />
    </g>
  );
}
