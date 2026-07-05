"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What are your operating hours?",
    answer: "We are open 24/7 for all members. Staffed hours are from 6:00 AM to 10:00 PM Monday through Friday, and 8:00 AM to 8:00 PM on weekends."
  },
  {
    question: "Do you offer a free trial?",
    answer: "Yes! We offer a 3-day free trial pass for local residents. You can claim it by visiting our front desk during staffed hours with a valid ID."
  },
  {
    question: "Can I cancel or freeze my membership?",
    answer: "Yes, you can freeze your membership for up to 3 months per year for a small admin fee. Cancellations require a 30-day notice for month-to-month plans."
  },
  {
    question: "Are group classes included in the membership?",
    answer: "Group classes are included in our Premium and Elite membership tiers. Basic members can purchase class packs separately."
  },
  {
    question: "Do I need to book classes in advance?",
    answer: "We highly recommend booking classes in advance through our app, as popular time slots (like 6:00 PM) tend to fill up quickly."
  }
];

export function FAQ() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-foreground mb-6">
            FREQUENTLY ASKED <span className="text-primary">QUESTIONS</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Got questions? We've got answers. If you don't find what you're looking for, feel free to contact us.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b-border border-b">
                <AccordionTrigger className="text-left font-bold text-lg hover:text-primary transition-colors py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
