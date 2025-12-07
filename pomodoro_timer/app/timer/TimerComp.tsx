"use client";
import { useEffect, useState, useRef } from "react";

export default function Timer({
  isPaused,
  workMinutes,
  breakMinutes,
  sessionStarted,
  onTimerStartPhase,
  onTogglePause
}: {
  isPaused: boolean;
  workMinutes: number | null;
  breakMinutes: number | null;
  sessionStarted: boolean;
  onTimerStartPhase: () => void;
  onTogglePause: () => void;
}) {
  if (workMinutes === null) throw new Error("workMinutes cannot be empty.");
  if (breakMinutes === null) throw new Error("breakMinutes cannot be empty.");

  const [mode, setMode] = useState<"work" | "break">("work");
  const [seconds, setSeconds] = useState(workMinutes * 60);
  const [finished, setFinished] = useState(false);

  const alarmRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    alarmRef.current = new Audio("/alarm.mp3");
  }, []);

  useEffect(() => {
    if (sessionStarted) {
      setMode("work");
      setFinished(false);
      setSeconds(workMinutes * 60);
    }
  }, [sessionStarted, workMinutes]);

  useEffect(() => {
    if (isPaused || !sessionStarted || finished) return;

    const id = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          setFinished(true);
          alarmRef.current?.play();
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [isPaused, sessionStarted, finished]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;

  const setFavicon = (href: string) => {
    let link = document.querySelector("link[rel*='icon']") as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link") as HTMLLinkElement;
      link.rel = "icon";
      document.head.appendChild(link);
    }
    link.href = href;
  };

  useEffect(() => {
    if (!sessionStarted) {
      document.title = "Study Timer";
      setFavicon("/favicon.ico");
      return;
    }

    if (finished) {
      document.title = mode === "work" ? "Work Done!" : "Break Done!";
      setFavicon("/book.png");
      return;
    }

    const mm = String(mins).padStart(2, "0");
    const ss = String(secs).padStart(2, "0");

    document.title = `${mm}:${ss} • ${mode === "work" ? "Focus" : "Break"}`;
    setFavicon("/book.png");
  }, [mins, secs, sessionStarted, mode, finished]);

  const startBreak = () => {
    setMode("break");
    setSeconds(breakMinutes * 60);
    setFinished(false);
    onTimerStartPhase();
  };

  const startWork = () => {
    setMode("work");
    setSeconds(workMinutes * 60);
    setFinished(false);
    onTimerStartPhase();
  };

  return (
    <div className="text-center" style={{ color: "white" }}>
      <div style={{ fontSize: "3rem", fontWeight: 600 }}>
        {mins}:{secs < 10 ? "0" : ""}{secs}
      </div>

      {!finished && (
        <button
          onClick={onTogglePause}
          className="px-3 py-1 bg-white/20 rounded-lg hover:bg-white/30 backdrop-blur-md text-m text-white"
        >
          {isPaused ? "Play" : "Pause"}
        </button>
      )}

      <div className="">
        {finished && mode === "work" && (
          <button
            onClick={startBreak}
            className="px-3 py-1 bg-white/20 rounded-lg hover:bg-white/30 backdrop-blur-md text-xl text-white"
          >
            Start Break
          </button>
        )}

        {finished && mode === "break" && (
          <button
            onClick={startWork}
            className="px-3 py-1 bg-white/20 rounded-lg hover:bg-white/30 backdrop-blur-md text-xl text-white"
          >
            Start Work
          </button>
        )}
      </div>
    </div>
  );
}
