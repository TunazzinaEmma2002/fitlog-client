"use client";
import { useStore } from "@/lib/store";

export default function Toast() {
  const { toast } = useStore();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4" aria-live="polite">
      {toast && (
        <div className="rounded-full border border-line bg-card2 px-5 py-2.5 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}
