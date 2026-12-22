"use client";
import { useRef, useEffect } from "react";
import { useLang } from "@/lib/i18n";
export default function Modal({
  title,
  close,
  children,
  variant = "",
}: {
  title: string;
  close: () => void;
  children: React.ReactNode;
  variant?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const { L } = useLang();
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      ref={ref}
      className={"dialog " + variant}
      aria-label={title}
      onCancel={(event) => {
        event.stopPropagation();
        close();
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="dialog-head">
        <h3>{title}</h3>
        <button className="close" aria-label={L("Tutup", "Close")} onClick={close}>
          ×
        </button>
      </div>
      <div className="modal-content">{children}</div>
    </dialog>
  );
}
