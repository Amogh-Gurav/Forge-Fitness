"use client";

import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, Trophy, Users } from "lucide-react";

const features = [
  {
    icon: <Dumbbell size={40} />,
    title: "Premium Equipment",
    description: "Access to top-tier, industry-leading strength and cardio machines for optimal results."
  },
  {
    icon: <Users size={40} />,
    title: "Expert Trainers",
    description: "Our certified coaches provide personalized guidance tailored to your specific fitness goals."
  },
  {
    icon: <HeartPulse size={40} />,
    title: "Diverse Classes",
    description: "From high-intensity interval training to yoga, we offer classes for all fitness levels."
  },
  {
    icon: <Trophy size={40} />,
    title: "Community Focus",
    description: "Join a supportive community of like-minded individuals dedicated to becoming their best selves."
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            WHY CHOOSE <span className="text-primary">FORGE FITNESS</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We don't just provide a space to work out. We provide the tools, the expertise, and the environment you need to forge the best version of yourself.
          </p>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={itemVariants}
              className="bg-surface border border-border p-8 rounded-xl flex flex-col items-center text-center group hover:border-primary/50 transition-colors"
            >
              <div className="mb-6 p-4 bg-background rounded-full text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
