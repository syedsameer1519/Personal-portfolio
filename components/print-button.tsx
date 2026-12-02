"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="border border-ink bg-ink px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-bg"
    >
      Save as PDF
    </button>
  );
}
