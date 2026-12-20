"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare, BookOpen } from "lucide-react";
import { TERMS_CONTACT_EMAIL } from "@/lib/legal/terms-data";
import FinalCTA from "@/components/FinalCTA";

const supportLinks = [
  {
    name: "Email Clever Labs",
    description: TERMS_CONTACT_EMAIL,
    href: "mailto:" + TERMS_CONTACT_EMAIL,
    icon: <Mail aria-hidden size={28} />,
  },
  {
    name: "Panduan CleverCV",
    description: "Pelajari cara membuat CV dan melacak lamaran",
    href: "/blog",
    icon: <BookOpen aria-hidden size={28} />,
  },
];

export default function SupportPage() {
  return (
    <div className="w-full min-h-screen flex flex-col bg-[#0A0A0A] overflow-hidden">

      {/* === HERO SECTION (no form) === */}
      <section className="relative w-full flex flex-col items-center justify-center pt-40 pb-24 px-6">
        {/* Purple glow orb */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 50% 30%, rgba(120,60,220,0.55) 0%, rgba(80,30,160,0.25) 45%, transparent 70%)",
            filter: "blur(40px)",
          }}
        />

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-white/70 font-medium mb-8 relative z-10 backdrop-blur-sm"
        >
          <MessageSquare size={14} />
          Pusat bantuan
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-bricolage text-5xl md:text-[62px] leading-tight font-medium tracking-tight text-white text-center relative z-10"
        >
          Butuh bantuan<br />atau punya masukan?
        </motion.h1>
      </section>

      {/* === COMMUNITY SECTION === */}
      <section className="relative w-full flex flex-col items-center pb-0 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-bricolage text-4xl md:text-5xl font-medium tracking-tight text-white text-center mb-12 relative z-10"
        >
          Hubungi kami atau baca panduan
        </motion.h2>

        {/* Card grid with dot grid only behind it */}
        <div className="relative w-full max-w-2xl">
          {/* Dot grid tightly masked to card area only */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage: "radial-gradient(ellipse 85% 90% at 50% 50%, black 25%, transparent 75%)",
              WebkitMaskImage: "radial-gradient(ellipse 85% 90% at 50% 50%, black 25%, transparent 75%)",
              opacity: 0.25,
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10 mb-24">
            {supportLinks.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}

                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.1 }}
                className="group flex flex-col items-center justify-center gap-4 py-14 px-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-white/15 transition-colors">
                  {link.icon}
                </div>
                <div className="text-center">
                  <p className="font-semibold text-white text-lg mb-1">{link.name}</p>
                  <p className="text-white/40 text-sm">{link.description}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
