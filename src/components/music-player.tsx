"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Show player after short delay
    const t = setTimeout(() => setVisible(true), 1200);

    const audio = audioRef.current;
    if (!audio) return () => clearTimeout(t);
    audio.volume = 0.22;

    const tryPlay = () => {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    };

    // Unlock on first interaction — browsers block autoplay until then
    const unlock = () => {
      tryPlay();
      window.removeEventListener("click", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("scroll", unlock);
    };
    window.addEventListener("click", unlock, { once: true });
    window.addEventListener("touchstart", unlock, { once: true });
    window.addEventListener("keydown", unlock, { once: true });
    window.addEventListener("scroll", unlock, { once: true });

    return () => {
      clearTimeout(t);
      window.removeEventListener("click", unlock);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("keydown", unlock);
      window.removeEventListener("scroll", unlock);
    };
  }, []);

  const toggle = (e: React.MouseEvent) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/music/ambient.mp3" loop preload="auto" />

      <button
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        className="fixed bottom-6 left-6 z-[9999] flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300"
        style={{
          background: "rgba(10,10,10,0.88)",
          border: "1px solid rgba(255,184,28,0.25)",
          backdropFilter: "blur(16px)",
          color: playing ? "#FFB81C" : "rgba(255,255,255,0.35)",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(12px)",
          boxShadow: playing ? "0 0 20px rgba(255,184,28,0.15)" : "none",
        }}
      >
        {playing ? (
          <Volume2 className="size-3.5" style={{ color: "#FFB81C" }} />
        ) : (
          <VolumeX className="size-3.5" />
        )}
        <span>{playing ? "ON" : "OFF"}</span>

        {/* EQ bars — animate when music is playing */}
        {playing && (
          <span className="flex items-end gap-[2px]" style={{ height: "14px" }}>
            <span className="w-[3px] rounded-full" style={{ background: "#FFB81C", animation: "eq1 0.8s ease-in-out infinite" }} />
            <span className="w-[3px] rounded-full" style={{ background: "#FFB81C", animation: "eq2 0.9s ease-in-out infinite" }} />
            <span className="w-[3px] rounded-full" style={{ background: "#FFB81C", animation: "eq3 0.7s ease-in-out infinite" }} />
          </span>
        )}
      </button>
    </>
  );
}
