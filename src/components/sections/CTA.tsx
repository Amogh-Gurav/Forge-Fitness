"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571019614242-c5c5adee9f50?q=80&w=2070&auto=format&fit=crop')" }}
      >
        <div className="absolute inset-0 bg-primary/90 bg-gradient-to-r from-primary/95 to-primary/80 mix-blend-multiply" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto text-center"
        >
          <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl text-white mb-6">
            READY TO START YOUR TRANSFORMATION?
          </h2>
          <p className="text-xl text-white/90 mb-10 font-medium">
            Join Forge Fitness today and get your first month for 50% off. No commitment required.
          </p>
          <Link href="/contact" className={buttonVariants({ variant: "secondary", size: "lg" }) + " font-bold tracking-wider text-base h-14 px-10"}>
            CLAIM YOUR OFFER
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
