"use client";

import { motion } from "framer-motion";
import FallingPetals from "@/components/FallingPetals";
import GoldSparkles from "./GoldSparkles";

const events = [
  {
    eyebrow: "Wedding Ceremony",
    title: "Sumuhurtham",
    day: "Saturday",
    date: "02 January 2027",
    time: "7:04 PM",
    venue: "At the Bride's Home",
    address: "Andhra Pradesh",
    map: "https://maps.app.goo.gl/EdtjTebZzaqnoD4z9?g_st=ac",
  },
  {
    eyebrow: "Reception & Dinner",
    title: "Reception",
    day: "Sunday",
    date: "03 January 2027",
    time: "7:00 PM onwards",
    venue: "Thirupathi Bhimas",
    address: "Kakinada, Andhra Pradesh",
    map: "https://share.google/UXO0CW7JZzaXH8uFr",
  },
];

export default function Location() {
  return (
    <section id="venue" className="relative isolate overflow-hidden bg-[#F9F0E3] px-5 py-20 text-[#762D40]">
      <FallingPetals />
      <GoldSparkles />
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <img src="/palace-outline.png" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-[0.35]" />
        <div className="absolute inset-0 bg-[#FFF9EF]/70" />
      </div>
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#A7834C]">Celebrate with us</p>
        <h2 className="font-greatVibes text-6xl md:text-8xl text-[#762D40]">Wedding Celebrations</h2>
        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {events.map((event) => (
            <motion.article key={event.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="rounded-[28px] border border-[#C69A4E]/40 bg-[#FFF9F0]/90 px-6 py-9 shadow-[0_15px_50px_rgba(118,45,64,0.08)] md:px-9">
              <p className="text-xs uppercase tracking-[0.28em] text-[#A7834C]">{event.eyebrow}</p>
              <h3 className="mt-4 font-cormorant text-4xl font-semibold text-[#762D40] md:text-5xl">{event.title}</h3>
              <div className="my-5 text-2xl text-[#B68B3D]">❦</div>
              <p className="font-cormorant text-3xl font-semibold">{event.day}</p>
              <p className="mt-2 tracking-[0.18em] text-[#986F3B]">{event.date}</p>
              <p className="mt-4 font-serif text-lg italic text-[#765D4A]">{event.time}</p>
              <div className="mx-auto my-6 h-px w-20 bg-[#C69A4E]/60" />
              <p className="font-cormorant text-2xl font-semibold">{event.venue}</p>
              <p className="mt-2 text-sm text-[#765D4A]">{event.address}</p>
              <a href={event.map} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-[#C69A4E] bg-[#762D40] px-7 py-3 text-xs uppercase tracking-[0.18em] text-white shadow-lg transition hover:bg-[#8D3B50]">📍 Get Directions →</a>
            </motion.article>
          ))}
        </div>
        <div className="mx-auto mt-12 max-w-4xl rounded-[28px] border border-[#C69A4E]/35 bg-[#FFF9F0]/80 p-7 md:p-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[#A7834C]">With the blessings of our parents</p>
          <div className="mt-6 grid gap-7 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#A7834C]">Groom's Parents</p>
              <p className="mt-2 font-cormorant text-2xl font-semibold">Kotha Sathish Kumar</p>
              <p className="font-cormorant text-2xl font-semibold">Kotha Kanaka Maha Lakshmi</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-[#A7834C]">Bride's Parents</p>
              <p className="mt-2 font-cormorant text-2xl font-semibold">Miriyala Srinivas Rao</p>
              <p className="font-cormorant text-2xl font-semibold">Nagamani</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
