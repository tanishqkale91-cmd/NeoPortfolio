/**
 * Seamless SSR/Suspense curtain fallback matching Scene 1 of KageLoader.
 * Prevents any flash of the underlying website or a tiny centered legacy logo
 * before client hydration completes.
 */
export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-[#F2E8D5]"
      aria-live="polite"
      aria-label="Opening KAGE theatre curtains"
    >
      <div className="kage-theatre-fabric absolute inset-y-0 left-0 w-[50.5%] border-r border-[#B99A62]/40" />
      <div className="kage-theatre-fabric absolute inset-y-0 right-0 w-[50.5%] border-l border-[#B99A62]/40" />
      <div className="relative z-10 flex flex-col items-center text-center text-[#F2E8D5]">
        <div className="flex h-20 w-20 items-center justify-center border-[2.5px] border-[#B99A62] bg-[#171512] font-jp text-4xl font-black text-[#F2E8D5]">
          影
        </div>
        <p className="mt-4 font-display text-4xl tracking-[0.14em] pl-[0.14em]">
          KAGE
        </p>
      </div>
    </div>
  );
}
