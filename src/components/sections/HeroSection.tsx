"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-background/80 bg-gradient-to-t from-background via-background/60 to-background/30" />
      </div>

      <div className="container relative z-10 px-4 md:px-6 mx-auto flex flex-col items-center text-center mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="font-heading text-5xl sm:text-6xl md:text-8xl lg:text-9xl tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/70 mb-6">
            STRONGER EVERY <span className="text-primary">DAY</span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto font-medium">
            Join the most premium fitness facility in the city. World-class equipment, personalized coaching, and a community built for champions.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/membership" className={buttonVariants({ size: "lg" }) + " w-full sm:w-auto font-bold tracking-wider text-base h-14 px-8"}>
              START YOUR JOURNEY
            </Link>
            <Link href="/programs" className={buttonVariants({ variant: "outline", size: "lg" }) + " w-full sm:w-auto font-bold tracking-wider text-base h-14 px-8 border-2"}>
              EXPLORE PROGRAMS
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 mt-20 pt-10 border-t border-border/50 w-full max-w-5xl"
        >
          <div className="flex flex-col items-center">
            <h3 className="font-heading text-4xl md:text-5xl text-primary">50+</h3>
            <p className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Expert Trainers</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-heading text-4xl md:text-5xl text-primary">200+</h3>
            <p className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Classes/Week</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-heading text-4xl md:text-5xl text-primary">15k</h3>
            <p className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Active Members</p>
          </div>
          <div className="flex flex-col items-center">
            <h3 className="font-heading text-4xl md:text-5xl text-primary">24/7</h3>
            <p className="text-sm md:text-base text-muted-foreground font-medium uppercase tracking-wider">Access</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
