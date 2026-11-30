/** Logo provisional: círculo con un rombo. */
export default function Marca({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden>
      <circle cx="15" cy="15" r="15" fill="#d51f10" stroke="rgba(255,255,255,.55)" />
      <path d="M15 7.5 L22.5 15 L15 22.5 L7.5 15 Z" fill="#fff" />
    </svg>
  );
}
