/** Logo de DataLabs (pila de datos + circuito), redibujado del anterior. Toma el color del texto que lo rodea. */
import { useId } from "react";

export default function Marca({ size = 34, className = "" }: { size?: number; className?: string }) {
  const id = useId();
  return (
    <svg width={size} height={Math.round((size * 580) / 616)} viewBox="100 90 616 580" className={className} aria-hidden>
      <defs>
        <mask id={id} maskUnits="userSpaceOnUse" x="100" y="90" width="620" height="580">
          <g fill="#fff">
            <path d="M118 214 L396 105 Q405 102 414 105 L697 214 Q704 220 697 227 L414 342 Q405 346 396 342 L118 227 Q111 220 118 214 Z" />
            <path d="M118 270 L405 382 L697 270 L697 345 L405 458 L118 345 Z" />
            <path d="M118 372 L405 483 L697 372 L697 438 L405 548 L118 438 Z" />
            <path d="M118 464 L405 574 L697 464 L697 522 L405 634 L118 522 Z" />
          </g>
          {([["#000", 76, 63], ["#fff", 36, 43]] as const).map(([color, ancho, radio]) => (
            <g key={color}>
              <g fill="none" stroke={color} strokeWidth={ancho} strokeLinecap="round" strokeLinejoin="round">
                <path d="M405 232 V350 Q405 386 368 386 H284" />
                <path d="M284 384 V510 Q284 540 312 551 L403 596" />
                <path d="M524 452 V532 Q524 562 496 573 L403 596" />
              </g>
              <circle cx="405" cy="230" r={radio} fill={color} />
              <circle cx="284" cy="384" r={radio} fill={color} />
              <circle cx="524" cy="452" r={radio} fill={color} />
              <circle cx="403" cy="598" r={radio} fill={color} />
            </g>
          ))}
        </mask>
      </defs>
      <rect x="100" y="90" width="620" height="580" fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
}
