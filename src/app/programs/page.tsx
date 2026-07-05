import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";

export const metadata = {
  title: "Programs | Forge Fitness",
  description: "Explore our diverse range of fitness programs including Strength Training, CrossFit, HIIT, Yoga, and more.",
};

const allPrograms = [
  {
    id: "strength",
    title: "Strength Training",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
    desc: "Build muscle and increase power with our free weights, plate-loaded machines, and expert guidance.",
    details: ["Beginner to Advanced", "Hypertrophy Focus", "Powerlifting Equipment"],
  },
  {
    id: "crossfit",
    title: "CrossFit",
    image: "https://images.unsplash.com/photo-1526502619081-f624d770c0c6?q=80&w=2072&auto=format&fit=crop",
    desc: "High-intensity functional movements designed to improve overall physical preparedness in a group setting.",
    details: ["Daily WODs", "Olympic Lifting", "Gymnastics Elements"],
  },
  {
    id: "hiit",
    title: "HIIT (High-Intensity Interval Training)",
    image: "https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?q=80&w=1925&auto=format&fit=crop",
    desc: "Burn calories fast with short, intense bursts of exercise followed by brief recovery periods.",
    details: ["Max Calorie Burn", "45-Minute Sessions", "Cardio Conditioning"],
  },
  {
    id: "yoga",
    title: "Yoga & Mobility",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=2120&auto=format&fit=crop",
    desc: "Improve flexibility, core strength, and mental focus with our expert-led Vinyasa and Yin Yoga sessions.",
    details: ["All Levels Welcome", "Breathwork Focus", "Recovery Enhancement"],
  },
  {
    id: "weight-loss",
    title: "Weight Loss Bootcamp",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
    desc: "A structured, results-oriented program combining nutrition coaching with fat-burning workouts.",
    details: ["Nutrition Plan", "Weekly Check-ins", "Group Accountability"],
  },
  {
    id: "zumba",
    title: "Zumba",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
    desc: "A fun, energetic dance workout that feels more like a party than exercise.",
    details: ["Upbeat Music", "Cardio Dance", "Beginner Friendly"],
  },
  {
    id: "bodybuilding",
    title: "Bodybuilding",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop",
    desc: "Target specific muscle groups to sculpt and build an aesthetic physique.",
    details: ["Isolation Machines", "Posing Room Access", "Contest Prep Coaching"],
  },
];

export default function ProgramsPage() {
  return (
    <div className="pt-24 pb-24">
      {/* Page Header */}
      <div className="bg-surface py-16 border-b border-border mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading text-5xl md:text-7xl text-foreground mb-4">
            OUR <span className="text-primary">PROGRAMS</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Find the perfect workout style for your goals. From strength to mobility, we have something for everyone.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="space-y-24">
          {allPrograms.map((program, index) => (
            <div 
              key={program.id} 
              id={program.id}
              className={`flex flex-col md:flex-row gap-8 lg:gap-16 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="w-full md:w-1/2 relative aspect-[4/3] rounded-2xl overflow-hidden border border-border">
                <Image 
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
              
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <h2 className="font-heading text-4xl lg:text-5xl mb-4">{program.title}</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  {program.desc}
                </p>
                
                <div className="space-y-4 mb-8">
                  <h4 className="font-bold uppercase tracking-wider text-sm text-foreground/80">Program Highlights</h4>
                  <ul className="space-y-2">
                    {program.details.map((detail, i) => (
                      <li key={i} className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-foreground/90">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className={buttonVariants({ size: "lg" }) + " font-bold tracking-wider"}>
                    ASK A TRAINER
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
