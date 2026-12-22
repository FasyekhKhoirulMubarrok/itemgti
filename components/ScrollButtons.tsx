"use client";
import { useLang } from "@/lib/i18n";
export default function ScrollButtons({ id }: { id: string }) {
  const { L } = useLang();
  return (
    <>
      {[-1, 1].map((d) => (
        <button
          key={d}
          className="iconbtn"
          aria-label={d === 1 ? L("Berikutnya", "Next") : L("Sebelumnya", "Previous")}
          onClick={() => {
            const row = document.getElementById(id);
            if (row)
              row.scrollBy({
                left: d * row.clientWidth * 0.85,
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
              });
          }}
        >
          {d === 1 ? "›" : "‹"}
        </button>
      ))}
    </>
  );
}
