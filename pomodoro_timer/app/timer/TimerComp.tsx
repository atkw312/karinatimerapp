"use client";
import { useEffect, useState, useRef } from "react";

export default function Timer({
  timerType,
  isPaused,
  workMinutes,
  breakMinutes,
  sessionStarted,
  onTimerStartPhase,
  onTogglePause
}: {
  timerType: string;
  isPaused: boolean;
  workMinutes: number;
  breakMinutes: number;
  sessionStarted: boolean;
  onTimerStartPhase: () => void;
  onTogglePause: () => void;
}) {
  const [mode, setMode] = useState<"work" | "break">("work");

  let initialSeconds;

  if (timerType === "pomodoro") {
    initialSeconds = workMinutes * 60;
  } else {
    initialSeconds = 0;
  }


  const [seconds, setSeconds] = useState(initialSeconds);
  const [finished, setFinished] = useState(false);

  const alarmRef = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    alarmRef.current = new Audio("/alarm.mp3");
  }, []);

  useEffect(() => {
    if (!sessionStarted) return;

    if (timerType === "pomodoro") {
      setMode("work");
      setSeconds(workMinutes * 60);
      setFinished(false);
    } else {
      setMode("work");
      setSeconds(0);
      setFinished(false);
    }
  }, [sessionStarted, timerType, workMinutes]);


  useEffect(() => {
    if (isPaused || !sessionStarted || finished) return;

    const id = setInterval(() => {
      setSeconds((s) => {
        if (timerType === "stopwatch" || timerType === "flowmodoro") {
          return s + 1;
        }

        if (s <= 1) {
          setFinished(true);
          alarmRef.current?.play();
          return 0;
        }
        return s - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [isPaused, sessionStarted, finished, timerType]);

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

    if (finished && timerType === "pomodoro") {
      document.title = mode === "work" ? "Work Done!" : "Break Done!";
      setFavicon("/book.png");
      return;
    }

    const mm = String(mins).padStart(2, "0");
    const ss = String(secs).padStart(2, "0");
    const label =
      timerType === "pomodoro"
        ? mode === "work"
          ? "Focus"
          : "Break"
        : timerType === "flowmodoro"
          ? "Flow"
          : "Timer";

    document.title = `${mm}:${ss} • ${label}`;
    setFavicon("/book.png");
  }, [mins, secs, sessionStarted, mode, finished, timerType]);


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

      {timerType === "pomodoro" && (
        <div>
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
      )}
    </div>
  );
}
