"use client";

import { useRef, useState } from "react";
import Hero from "@/components/Hero";
import Location from "@/components/Location";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Intro from "@/components/Intro";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const openInvitation = async () => {
    setShowIntro(false);
    try {
      await audioRef.current?.play();
      setPlaying(true);
    } catch (error) {
      // Some browsers may still require a second tap; the music control remains available.
      console.warn("Could not start wedding music automatically:", error);
    }
  };

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      try { await audio.play(); setPlaying(true); }
      catch (error) { console.warn("Could not play wedding music:", error); }
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src="/music.mp3" loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <Intro show={showIntro} onOpen={openInvitation} />
      {!showIntro && (
        <>
          <Navbar />
          <Hero />
          <Location />
          <Footer />
          <button onClick={toggleMusic} aria-label={playing ? "Turn wedding music off" : "Turn wedding music on"} title={playing ? "Music on — tap to pause" : "Music off — tap to play"} className="fixed bottom-5 right-5 z-[1000] flex h-12 w-12 items-center justify-center rounded-full border border-[#C69A4E] bg-[#FFF9F0]/95 text-xl text-[#762D40] shadow-xl">
            {playing ? "♫" : "♪"}
          </button>
        </>
      )}
    </>
  );
}
