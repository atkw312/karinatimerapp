"use client";

import { useRef, useState } from "react";
import Timer from "./TimerComp";
import Image from "next/image";
import "./timer.css";

export default function Page() {
  const [showSettings, setShowSettings] = useState(true);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const [workMinutes, setWorkMinutes] = useState<number | null>(25);
  const [breakMinutes, setBreakMinutes] = useState<number | null>(5);

  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const mainVideoRef = useRef<HTMLVideoElement>(null);

  const startSession = () => {
    setShowSettings(false);

    setTimeout(() => {
      setSessionStarted(true);
      bgVideoRef.current?.play();
      mainVideoRef.current?.play();
    }, 300);
  };

  const togglePlayPause = () => {
    const newPaused = !isPaused;
    setIsPaused(newPaused);

    if (newPaused) {
      bgVideoRef.current?.pause();
      mainVideoRef.current?.pause();
    } else {
      bgVideoRef.current?.play();
      mainVideoRef.current?.play();
    }
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-styling">

      <Image
        src="/yujimin_placeholder_1.png"
        alt="background"
        fill
        className={`object-cover blur-2xl scale-125 transition-opacity duration-700 z-0
          ${sessionStarted && videoLoaded ? "opacity-0" : "opacity-100"}`}
      />

      <video
        ref={bgVideoRef}
        src="https://studyvids.s3.us-east-2.amazonaws.com/karinaweversestudyedited.mp4"
        muted
        playsInline
        preload="auto"
        loop
        onLoadedData={() => setVideoLoaded(true)}
        className={`absolute inset-0 w-full h-full object-cover blur-2xl scale-125 transition-opacity duration-700 z-0
          ${sessionStarted && videoLoaded ? "opacity-25" : "opacity-0"}`}
      />

      <div
        className={`absolute inset-0 flex items-center justify-center z-10 transition-opacity duration-700
          ${sessionStarted && videoLoaded ? "opacity-100" : "opacity-0"}`}
      >
        <video
          ref={mainVideoRef}
          src="https://studyvids.s3.us-east-2.amazonaws.com/karinaweversestudyedited.mp4"
          muted
          playsInline
          preload="auto"
          loop
          className="max-h-full object-contain"
        />
      </div>

      {sessionStarted && videoLoaded && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <Timer
            isPaused={isPaused}
            workMinutes={workMinutes}
            breakMinutes={breakMinutes}
            sessionStarted={sessionStarted}
            onTogglePause={() => {
              setIsPaused((prev) => {
                const next = !prev;

                if (next) {
                  bgVideoRef.current?.pause();
                  mainVideoRef.current?.pause();
                } else {
                  bgVideoRef.current?.play();
                  mainVideoRef.current?.play();
                }

                return next;
              });
            }}
            onTimerStartPhase={() => {
              bgVideoRef.current?.play();
              mainVideoRef.current?.play();
              setIsPaused(false);
            }}
          />
        </div>
      )}

      {showSettings && (
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/60 backdrop-blur-lg text-white p-6">

          <h1 className="text-4xl font-semibold mb-6">Timer Settings</h1>

          <div className="space-y-4 text-lg">

            <div className="flex flex-col items-center">
              <label>Work Duration (minutes)</label>
              <input
                type="number"
                value={workMinutes === null ? "" : workMinutes}
                onChange={(e) => {
                  const value = e.target.value;

                  if (value === "") {
                    setWorkMinutes(null);
                    return;
                  }

                  setWorkMinutes(Number(value));
                }}
                onBlur={() => {
                  if (workMinutes === null) {
                    setWorkMinutes(0);
                  }
                }}
                className="text-white p-2 rounded mt-1 bg-white/10 border border-white/40 focus:border-white/80 focus:outline-none transition"

              />
            </div>

            <div className="flex flex-col items-center">
              <label>Break Duration (minutes)</label>
              <input
                type="number"
                value={breakMinutes === null ? "" : breakMinutes}
                onChange={(e) => {
                  const value = e.target.value;

                  if (value === "") {
                    setBreakMinutes(null);
                    return;
                  }

                  setBreakMinutes(Number(value));
                }}
                onBlur={() => {
                  if (breakMinutes === null) {
                    setBreakMinutes(0);
                  }
                }} className="text-white p-2 rounded mt-1 bg-white/10 border border-white/40 focus:border-white/80 focus:outline-none transition"

              />
            </div>

            <button
              onClick={startSession}
              className="mt-6 px-6 py-3 bg-white/20 rounded-lg hover:bg-white/30 backdrop-blur-md text-xl"
            >
              Start
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
