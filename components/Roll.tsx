/** Text-roll label: on hover of the parent link/button a duplicate slides up and swaps in (250ms). */
export default function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span data-text={children}>{children}</span>
    </span>
  );
}
