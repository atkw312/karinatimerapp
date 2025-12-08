"use client";

import { useRef, useState } from "react";
import Timer from "./TimerComp";
import Image from "next/image";
import "./timer.css";

export default function Page() {
  const [showConfigSettings, setShowConfigSettings] = useState(true);
  const [sessionStarted, setSessionStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const [workMinutes, setWorkMinutes] = useState<number>(25);
  const [breakMinutes, setBreakMinutes] = useState<number>(5);

  const [tempWork, setTempWork] = useState<number>(25);
  const [tempBreak, setTempBreak] = useState<number>(5);

  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const mainVideoRef = useRef<HTMLVideoElement>(null);

  const openSettings = () => {
    setTempWork(workMinutes);
    setTempBreak(breakMinutes);
    setShowConfigSettings(true);
  };

  const startSession = () => {
    // convert temp values
    setWorkMinutes(tempWork);
    setBreakMinutes(tempBreak);

    setShowConfigSettings(false);

    setTimeout(() => {
      setSessionStarted(true);

      bgVideoRef.current?.play();
      mainVideoRef.current?.play();
    }, 300);
  };

  const saveSettings = () => {
    setWorkMinutes(tempWork);
    setBreakMinutes(tempBreak);
    setShowConfigSettings(false);
  };

  const cancelSettings = () => {
    setTempWork(workMinutes);
    setTempBreak(breakMinutes);
    setShowConfigSettings(false);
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
          onLoadedData={() => setVideoLoaded(true)}
          className="max-h-full object-contain"
        />
      </div>

      <div className="absolute top-5 left-5 flex items-center gap-4 z-60">

        <button
          onClick={() => window.location.href = "/"}
          className="hover:opacity-80 transition"
        >
          <Image
            src="/home.svg"
            alt="Home"
            width={32}
            height={32}
            className=""
          />
        </button>

        <button
          onClick={openSettings}
          className="hover:opacity-80 transition"
        >
          <Image
            src="/settings.svg"
            alt="Settings"
            width={32}
            height={32}
            className=""
          />
        </button>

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
                next ? bgVideoRef.current?.pause() : bgVideoRef.current?.play();
                next ? mainVideoRef.current?.pause() : mainVideoRef.current?.play();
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

      {showConfigSettings && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

          <div className="bg-black/70 p-8 rounded-2xl border border-white/20 w-96 text-white shadow-xl">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Timer Settings</h2>
              <button
                className="text-3xl hover:opacity-70"
                onClick={cancelSettings}
              >
                <Image
                  src="/cancel.svg"
                  alt="Close"
                  width={20}
                  height={20}
                />

              </button>
            </div>

            <div className="space-y-6">

              <div>
                <p className="opacity-90 mb-1">Work Duration (minutes)</p>
                <input
                  type="number"
                  value={tempWork}
                  onChange={(e) => setTempWork(Number(e.target.value))}
                  className="w-full bg-white/15 text-white px-3 py-2 rounded focus:outline-none border border-white/20"
                />
              </div>

              <div>
                <p className="opacity-90 mb-1">Break Duration (minutes)</p>
                <input
                  type="number"
                  value={tempBreak}
                  onChange={(e) => setTempBreak(Number(e.target.value))}
                  className="w-full bg-white/15 text-white px-3 py-2 rounded focus:outline-none border border-white/20"
                />
              </div>

              {!sessionStarted ? (
                <button
                  onClick={startSession}
                  className="w-full mt-4 py-3 bg-white/20 hover:bg-white/30 rounded-lg text-xl"
                >
                  Start Session
                </button>
              ) : (
                <button
                  onClick={saveSettings}
                  className="w-full mt-4 py-3 bg-white/20 hover:bg-white/30 rounded-lg text-xl"
                >
                  Save
                </button>
              )}

            </div>

          </div>
        </div>
      )}

    </div>
  );
}
