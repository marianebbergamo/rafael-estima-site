import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Play } from "lucide-react";

const videos = [
  { id: "Kd41bvF2T10", title: "Depoimento — Rafael Estima" },
  { id: "jQ6XXO6P-1U", title: "Depoimento — Rafael Estima" },
  { id: "3I5Zsl_-9KI", title: "Depoimento — Rafael Estima" },
  { id: "B4ZPbTX_jNs", title: "Depoimento — Rafael Estima" },
  { id: "Fg3w6_DRdrM", title: "Depoimento — Rafael Estima" },
  { id: "4Ek4TcvRDW8", title: "Depoimento — Rafael Estima" },
];

function VideoCard({ video, delay, inView }) {
  const [playing, setPlaying] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.6 }}
      className="bg-[#121212] overflow-hidden group"
    >
      <div className="aspect-video bg-[#1a1a1a] relative">
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1&rel=0`}
            title={video.title}
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => setPlaying(true)}
            className="w-full h-full relative flex items-center justify-center cursor-pointer"
            aria-label={`Reproduzir vídeo: ${video.title}`}
          >
            <img
              src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
              alt={video.title}
              className="w-full h-full object-cover grayscale contrast-110 group-hover:grayscale-0 transition-all duration-500"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
            <div className="absolute w-16 h-16 rounded-full bg-[#636B46] flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-6 h-6 text-[#F2F0E9] ml-1" fill="currentColor" />
            </div>
          </button>
        )}
      </div>
    </motion.div>
  );
}

export default function TestimonialsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="resultados" className="py-24 md:py-32 bg-[#E1DDD1]" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="text-caption text-[#636B46] mb-4"
        >
          Prova social
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="font-serif-display text-3xl md:text-5xl text-[#121212] leading-[1.1] mb-16 max-w-2xl"
        >
          Quem construiu resultados ao meu lado
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((v, i) => (
            <VideoCard key={v.id} video={v} delay={0.08 * i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
