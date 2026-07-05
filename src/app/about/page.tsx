import Image from "next/image";
import { Dumbbell, ShieldCheck, Zap, Users } from "lucide-react";

export const metadata = {
  title: "About Us | Forge Fitness",
  description: "Learn about the mission, values, and history behind Forge Fitness. We are more than just a gym, we are a community.",
};

const values = [
  {
    icon: <Dumbbell size={40} />,
    title: "Excellence",
    description: "We provide state-of-the-art equipment and world-class coaching to ensure you have the best tools for success."
  },
  {
    icon: <Users size={40} />,
    title: "Community",
    description: "We foster an inclusive, supportive environment where every member is encouraged to reach their full potential."
  },
  {
    icon: <Zap size={40} />,
    title: "Intensity",
    description: "We believe in pushing limits. Growth happens outside of your comfort zone, and we're here to guide you there."
  },
  {
    icon: <ShieldCheck size={40} />,
    title: "Integrity",
    description: "Honest feedback, transparent pricing, and a commitment to doing what's right for our members' health."
  }
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-24">
      {/* Hero */}
      <div className="bg-surface py-16 border-b border-border mb-16 relative overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading text-5xl md:text-7xl text-foreground mb-4">
            ABOUT <span className="text-primary">FORGE</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            More than just a gym. We are a facility dedicated to building stronger bodies and resilient minds.
          </p>
        </div>
      </div>

      {/* Story Section */}
      <div className="container mx-auto px-4 md:px-6 mb-24">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="w-full lg:w-1/2">
            <h2 className="font-heading text-4xl md:text-5xl mb-6">OUR <span className="text-primary">STORY</span></h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Founded in 2018, Forge Fitness was born out of frustration with the modern commercial gym industry. We saw too many facilities focused on packing people in rather than helping them progress.
              </p>
              <p>
                Our founder, Alex Sterling, envisioned a space where elite coaching and premium equipment were accessible to everyone—from beginners stepping into a gym for the first time, to professional athletes preparing for competition.
              </p>
              <p>
                Today, Forge Fitness stands as the premier training facility in the city. We've built a community of dedicated individuals who support each other, sweat together, and celebrate every victory along the way.
              </p>
            </div>
          </div>
          <div className="w-full lg:w-1/2 relative aspect-video rounded-2xl overflow-hidden border border-border">
            <Image 
              src="https://images.unsplash.com/photo-1571019614242-c5c5adee9f50?q=80&w=2070&auto=format&fit=crop"
              alt="Forge Fitness Facility"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className="bg-surface py-24 border-y border-border mb-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-4">CORE <span className="text-primary">VALUES</span></h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do, from how we design our programs to how we maintain our facility.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-background p-8 rounded-xl border border-border text-center group hover:border-primary/50 transition-colors">
                <div className="mb-6 inline-flex p-4 bg-surface rounded-full text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Facility Overview */}
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl text-foreground mb-4">OUR <span className="text-primary">FACILITY</span></h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Spanning over 20,000 square feet, our gym is designed to optimize your training experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border group">
            <Image src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" alt="Weight Room" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
              <h3 className="text-2xl font-bold text-white font-heading">FREE WEIGHTS AREA</h3>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border group">
            <Image src="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop" alt="Studio" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
              <h3 className="text-2xl font-bold text-white font-heading">GROUP CLASS STUDIO</h3>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-border group">
            <Image src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=2071&auto=format&fit=crop" alt="Recovery Area" fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
              <h3 className="text-2xl font-bold text-white font-heading">RECOVERY & SPA</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
