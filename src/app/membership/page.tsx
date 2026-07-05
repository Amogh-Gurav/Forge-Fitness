import { MembershipPreview } from "@/components/sections/MembershipPreview";
import { FAQ } from "@/components/sections/FAQ";
import { CTA } from "@/components/sections/CTA";

export const metadata = {
  title: "Membership | Forge Fitness",
  description: "Explore our membership plans and pricing. Find the perfect fit for your fitness goals at Forge Fitness.",
};

export default function MembershipPage() {
  return (
    <div className="pt-24">
      {/* Page Header */}
      <div className="bg-surface py-20 border-b border-border relative overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading text-5xl md:text-7xl text-foreground mb-4">
            MEMBERSHIP <span className="text-primary">PLANS</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No hidden fees, no long-term contracts. Just straightforward pricing for the best fitness experience in town.
          </p>
        </div>
      </div>

      <MembershipPreview />
      <FAQ />
      <CTA />
    </div>
  );
}
