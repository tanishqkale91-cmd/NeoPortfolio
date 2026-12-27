/**
 * Seamless SSR/Suspense curtain fallback matching Frame 0 of KageLoader.
 * Solid crimson inline backing guarantees the homepage never flashes before
 * CSS/hydration settles.
 */
export default function Loading() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "#6a1917",
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      aria-live="polite"
      aria-label="Opening KAGE theatre curtains"
    >
      <div
        style={{ backgroundColor: "#7c1f1c" }}
        className="kage-theatre-fabric absolute inset-y-0 left-0 w-[51%] border-r border-[#B99A62]/35"
      />
      <div
        style={{ backgroundColor: "#7c1f1c" }}
        className="kage-theatre-fabric absolute inset-y-0 right-0 w-[51%] border-l border-[#B99A62]/35"
      />
      <div className="relative z-10 flex flex-col items-center text-center text-[#F2E8D5]">
        <div className="flex h-24 w-24 items-center justify-center border-[3px] border-[#B99A62] bg-[#171512] font-jp text-5xl font-black text-[#F2E8D5] shadow-[7px_7px_0_rgba(23,21,18,0.55)]">
          影
        </div>
        <p className="mt-5 font-display text-5xl tracking-[0.12em] pl-[0.12em] text-[#F2E8D5]">
          KAGE
        </p>
      </div>
    </div>
  );
}
