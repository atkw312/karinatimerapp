"use client";

import { useRef, useState } from "react";
import Timer from "./TimerComp";
import Image from "next/image";
import { presets } from "../timer-profiles/page";
import "./timer.css";

export default function Page() {
  const [showPresetSelector, setShowPresetSelector] = useState(true);
  const [showConfigSettings, setShowConfigSettings] = useState(false);

  const [sessionStarted, setSessionStarted] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  const [timerType, setTimerType] = useState<string>("pomodoro");
  const [workMinutes, setWorkMinutes] = useState<number>(25);
  const [breakMinutes, setBreakMinutes] = useState<number>(5);

  const [tempWork, setTempWork] = useState<number>(25);
  const [tempBreak, setTempBreak] = useState<number>(5);

  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const mainVideoRef = useRef<HTMLVideoElement>(null);


  const handlePresetSelect = (preset: any) => {
    setTimerType(preset.type);
    setWorkMinutes(preset.work);
    setBreakMinutes(preset.break);
    setTempWork(preset.work);
    setTempBreak(preset.break);

    setShowPresetSelector(false);

    setTimeout(() => {
      setSessionStarted(true);
      bgVideoRef.current?.play();
      mainVideoRef.current?.play();
    }, 300);
  };


  const openSettings = () => {
    setTempWork(workMinutes);
    setTempBreak(breakMinutes);
    setShowConfigSettings(true);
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
          <Image src="/home.svg" alt="Home" width={32} height={32} />
        </button>

        {sessionStarted && (
          <button onClick={openSettings} className="hover:opacity-80 transition">
            <Image src="/settings.svg" alt="Settings" width={32} height={32} />
          </button>
        )}
      </div>

      {sessionStarted && videoLoaded && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <Timer
            timerType={timerType}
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

      {showPresetSelector && (
        <div className="absolute inset-0 z-50 flex flex-col items-center p-10 bg-black/70 backdrop-blur-sm text-white overflow-y-auto">

          <h1 className="text-4xl font-semibold mb-10">Choose a Preset</h1>

          <div className="space-y-6 w-full max-w-3xl">
            {presets.map((preset, i) => (
              <button
                key={i}
                onClick={() => handlePresetSelect(preset)}
                className="w-full text-left bg-white/10 hover:bg-white/20 transition p-6 rounded-xl"
              >
                <div className="text-xl font-semibold">{preset.name}</div>
                <div className="text-sm opacity-80 mt-1">
                  Type: {preset.type.charAt(0).toUpperCase() + preset.type.slice(1)}
                </div>

                <div className="text-sm opacity-60 mt-2">
                  {preset.type === "pomodoro" &&
                    `${preset.work} min work • ${preset.break} min break`}
                  {preset.type === "flowmodoro" && `Counts up • No break`}
                  {preset.type === "stopwatch" && `Stopwatch mode`}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {showConfigSettings && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

          <div className="bg-black/70 p-8 rounded-2xl border border-white/20 w-96 text-white shadow-xl">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold">Session Settings</h2>
              <button className="hover:opacity-70" onClick={cancelSettings}>
                <Image src="/cancel.svg" alt="Close" width={20} height={20} />
              </button>
            </div>

            <div>
              <p className="opacity-90 mb-1">Work Duration (minutes)</p>
              <input
                type="number"
                value={tempWork}
                onChange={(e) => setTempWork(Number(e.target.value))}
                className="w-full bg-white/15 text-white px-3 py-2 rounded"
              />
            </div>

            <div className="mt-6">
              <p className="opacity-90 mb-1">Break Duration (minutes)</p>
              <input
                type="number"
                value={tempBreak}
                onChange={(e) => setTempBreak(Number(e.target.value))}
                className="w-full bg-white/15 text-white px-3 py-2 rounded"
              />
            </div>

            <button
              onClick={saveSettings}
              className="w-full mt-6 py-3 bg-white/20 hover:bg-white/30 rounded-lg text-xl"
            >
              Save
            </button>

          </div>
        </div>
      )}

    </div>
  );
}
