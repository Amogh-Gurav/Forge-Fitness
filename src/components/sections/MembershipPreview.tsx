"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";

const plans = [
  {
    name: "BASIC",
    price: "$49",
    period: "/month",
    description: "Perfect for beginners looking to get started.",
    features: [
      "Access to gym floor",
      "Standard equipment",
      "Locker room access",
      "1 free personal training session"
    ],
    highlighted: false,
  },
  {
    name: "PREMIUM",
    price: "$89",
    period: "/month",
    description: "The complete fitness experience for dedicated members.",
    features: [
      "All Basic features",
      "Unlimited group classes",
      "Sauna & Spa access",
      "Monthly body composition scan",
      "Guest pass (2x/month)"
    ],
    highlighted: true,
  },
  {
    name: "ELITE",
    price: "$149",
    period: "/month",
    description: "For athletes demanding the highest level of coaching.",
    features: [
      "All Premium features",
      "4 Personal Training sessions/mo",
      "Nutrition plan & coaching",
      "Priority class booking",
      "Unlimited guest passes"
    ],
    highlighted: false,
  }
];

export function MembershipPreview() {
  return (
    <section className="py-24 bg-surface border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            CHOOSE YOUR <span className="text-primary">PLAN</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Transparent pricing with no hidden fees. Select the membership tier that best aligns with your goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative flex flex-col p-8 rounded-2xl border ${
                plan.highlighted 
                  ? "bg-background border-primary shadow-[0_0_30px_rgba(230,57,70,0.15)] md:-mt-4 md:mb-4" 
                  : "bg-background border-border"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold tracking-wider">
                  MOST POPULAR
                </div>
              )}
              
              <div className="mb-8 text-center border-b border-border/50 pb-8">
                <h3 className="font-heading text-3xl mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6 h-10">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold font-heading">{plan.price}</span>
                  <span className="text-muted-foreground">{plan.period}</span>
                </div>
              </div>
              
              <ul className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="text-primary shrink-0 mt-0.5" size={20} />
                    <span className="text-foreground/90">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link 
                href="/contact"
                className={buttonVariants({ 
                  variant: plan.highlighted ? "default" : "outline", 
                  size: "lg" 
                }) + ` w-full font-bold tracking-wider ${plan.highlighted ? "" : "border-2"}`}
              >
                CHOOSE {plan.name}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
