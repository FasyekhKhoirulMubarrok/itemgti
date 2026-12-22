"use client";
import Modal from "./Modal";
export default function Lightbox({ src, title, close }: { src: string; title: string; close: () => void }) {
  return (
    <Modal title={title} close={close} variant="zoom">
      <img src={src} alt={title} style={{ width: "100%", height: "70dvh", objectFit: "contain" }} />
    </Modal>
  );
}
