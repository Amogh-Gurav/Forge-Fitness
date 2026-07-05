"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const programs = [
  {
    id: "strength",
    title: "Strength Training",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
    desc: "Build muscle and increase power with our free weights and plate-loaded machines."
  },
  {
    id: "crossfit",
    title: "CrossFit",
    image: "https://images.unsplash.com/photo-1526502619081-f624d770c0c6?q=80&w=2072&auto=format&fit=crop",
    desc: "High-intensity functional movements designed to improve overall physical preparedness."
  },
  {
    id: "hiit",
    title: "HIIT",
    image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=1925&auto=format&fit=crop",
    desc: "Burn calories fast with short, intense bursts of exercise followed by brief recovery."
  },
  {
    id: "yoga",
    title: "Yoga & Mobility",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop",
    desc: "Improve flexibility, core strength, and mental focus with expert-led sessions."
  }
];

export function ProgramsOverview() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-4">
              DISCOVER OUR <span className="text-primary">PROGRAMS</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Whatever your goal, we have a program designed to get you there. Explore our diverse range of classes and specialized training areas.
            </p>
          </div>
          <Link 
            href="/programs" 
            className="inline-flex items-center gap-2 text-primary font-bold tracking-wider hover:text-white transition-colors group"
          >
            VIEW ALL PROGRAMS 
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, index) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-xl aspect-[3/4] cursor-pointer"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url('${program.image}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity group-hover:opacity-90" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="font-heading text-3xl text-white mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {program.title}
                </h3>
                <p className="text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100 text-sm mb-4">
                  {program.desc}
                </p>
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-150">
                  <ArrowRight size={20} className="text-white" />
                </div>
              </div>
              
              <Link href={`/programs#${program.id}`} className="absolute inset-0 z-10">
                <span className="sr-only">View {program.title} program</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
