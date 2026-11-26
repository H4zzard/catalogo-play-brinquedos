/**
 * Decoração festiva leve, feita em SVG. Sempre aria-hidden e com baixa
 * opacidade, para não competir com os produtos.
 */

export function RainbowArc({ className = "" }: { className?: string }) {
  const colors = ["#dc1f2b", "#ff8a1f", "#ffc61a", "#1f9d4c", "#1d5fd6", "#7b4fd6"];
  return (
    <svg aria-hidden="true" viewBox="0 0 600 300" className={className} fill="none">
      {colors.map((color, i) => (
        <path
          key={color}
          d={`M ${30 + i * 22} 300 A ${270 - i * 22} ${270 - i * 22} 0 0 1 ${570 - i * 22} 300`}
          stroke={color}
          strokeWidth="18"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

type Shape = "dot" | "star" | "bar";
interface Piece {
  shape: Shape;
  /** posição em % do contêiner */
  x: number;
  y: number;
  /** tamanho em px */
  size: number;
  color: string;
  rotate?: number;
}

// Peças nas laterais e no topo, longe dos textos centrais.
const PIECES: Piece[] = [
  { shape: "dot", x: 5, y: 12, size: 9, color: "#dc1f2b" },
  { shape: "star", x: 9, y: 42, size: 16, color: "#ffc61a", rotate: 12 },
  { shape: "bar", x: 4, y: 72, size: 16, color: "#1d5fd6", rotate: 35 },
  { shape: "bar", x: 22, y: 6, size: 14, color: "#1f9d4c", rotate: -25 },
  { shape: "dot", x: 94, y: 10, size: 9, color: "#1d5fd6" },
  { shape: "star", x: 91, y: 40, size: 18, color: "#dc1f2b", rotate: -10 },
  { shape: "bar", x: 95, y: 70, size: 16, color: "#ffc61a", rotate: -40 },
  { shape: "bar", x: 77, y: 5, size: 14, color: "#dc1f2b", rotate: 20 },
];

const STAR = "M12 1.5l2.9 6.6 7.1.7-5.4 4.8 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 8.8l7.1-.7z";

function PieceSvg({ piece }: { piece: Piece }) {
  const style = {
    left: `${piece.x}%`,
    top: `${piece.y}%`,
    width: piece.size,
    height: piece.size,
    transform: `translate(-50%, -50%) rotate(${piece.rotate ?? 0}deg)`,
  };
  return (
    <svg viewBox="0 0 24 24" className="absolute" style={style}>
      {piece.shape === "dot" && <circle cx="12" cy="12" r="11" fill={piece.color} />}
      {piece.shape === "star" && <path d={STAR} fill={piece.color} />}
      {piece.shape === "bar" && (
        <rect x="1" y="8" width="22" height="8" rx="4" fill={piece.color} />
      )}
    </svg>
  );
}

export function Confetti({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none ${className}`}>
      {PIECES.map((piece, i) => (
        <PieceSvg key={i} piece={piece} />
      ))}
    </div>
  );
}
