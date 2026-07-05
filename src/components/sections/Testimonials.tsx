"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Member since 2024",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",
    quote: "Joining Forge Fitness was the best decision I've made. The trainers are incredibly supportive and the facility is always pristine. I've achieved goals I never thought possible.",
  },
  {
    name: "Marcus Thorne",
    role: "Athlete",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop",
    quote: "As a competitive athlete, I need top-tier equipment. Forge has everything I need and more. The atmosphere here pushes you to grind harder every single day.",
  },
  {
    name: "Elena Rodriguez",
    role: "Member since 2023",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
    quote: "The group classes are phenomenal. I started with zero fitness background, and the community here made me feel welcome immediately. Highly recommended!",
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-surface border-t border-border overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            SUCCESS <span className="text-primary">STORIES</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Hear from the people who have transformed their lives at Forge Fitness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-background border border-border p-8 rounded-2xl relative"
            >
              <Quote className="absolute top-6 right-6 text-primary/20" size={60} />
              
              <div className="flex gap-1 text-primary mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={18} fill="currentColor" />
                ))}
              </div>
              
              <p className="text-foreground/90 italic mb-8 relative z-10 min-h-[100px]">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4">
                <div 
                  className="w-12 h-12 rounded-full bg-cover bg-center border-2 border-primary/50"
                  style={{ backgroundImage: `url('${testimonial.image}')` }}
                />
                <div>
                  <h4 className="font-bold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
