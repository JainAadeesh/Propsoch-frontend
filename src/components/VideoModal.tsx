"use client";
import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Props = {
  videoId: string;
  open: boolean;
  onClose: () => void;
};

const backdrop = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
const panel = { hidden: { opacity: 0, scale: 0.95 }, visible: { opacity: 1, scale: 1 } };

export default function VideoModal({ videoId, open, onClose }: Props) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          variants={backdrop}
          initial="hidden"
          animate="visible"
          exit="hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="absolute inset-0 bg-black/70"
            aria-hidden
            variants={backdrop}
            initial="hidden"
            animate="visible"
            exit="hidden"
          />

          <motion.div
            className="relative w-full max-w-4xl rounded-lg overflow-hidden z-10 shadow-2xl"
            variants={panel}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.18 }}
          >
            <button
              aria-label="Close video"
              onClick={onClose}
              className="absolute top-3 right-3 z-50 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black"
            >
              ✕
            </button>

            <div className="w-full aspect-video bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${videoId}?rel=0&autoplay=1`}
                title="Video"
                allow="autoplay; fullscreen"
                className="w-full h-full"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
