export function StaticBackdrop() {
  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        background:
          "radial-gradient(55% 45% at 78% 10%, rgba(122,92,255,0.22), transparent 62%), radial-gradient(45% 40% at 18% 78%, rgba(196,108,255,0.14), transparent 60%)",
      }}
    />
  );
}
