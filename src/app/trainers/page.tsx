import Image from "next/image";

const Instagram = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const Facebook = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const Twitter = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

export const metadata = {
  title: "Trainers | Forge Fitness",
  description: "Meet our expert team of certified personal trainers dedicated to helping you reach your fitness goals.",
};

const trainers = [
  {
    name: "Alex Sterling",
    role: "Head Coach & Founder",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop",
    bio: "With over 15 years in the fitness industry, Alex believes in a holistic approach to health, combining strength training with functional mobility.",
    certifications: ["NASM Certified Personal Trainer", "CrossFit Level 2", "Precision Nutrition Level 1"],
    experience: "15+ Years",
    specialization: "Strength & Conditioning",
    socials: { instagram: "#", twitter: "#" }
  },
  {
    name: "Mia Johnson",
    role: "Senior Yoga Instructor",
    image: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop",
    bio: "Mia brings a calming yet challenging energy to her classes. She focuses on mind-body connection and injury prevention.",
    certifications: ["500-Hour RYT", "FMS Level 1"],
    experience: "8 Years",
    specialization: "Yoga & Mobility",
    socials: { instagram: "#", facebook: "#" }
  },
  {
    name: "David Chen",
    role: "HIIT Specialist",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=1974&auto=format&fit=crop",
    bio: "David's high-energy workouts are designed to push you past your limits. His background in martial arts brings a unique dynamic to his sessions.",
    certifications: ["ACE Certified Personal Trainer", "Kettlebell Athletics Level 1"],
    experience: "5 Years",
    specialization: "High-Intensity Interval Training",
    socials: { instagram: "#", twitter: "#" }
  },
  {
    name: "Sarah Jenkins",
    role: "Powerlifting Coach",
    image: "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?q=80&w=1974&auto=format&fit=crop",
    bio: "A competitive powerlifter herself, Sarah specializes in technique optimization and strength programming for all levels.",
    certifications: ["USAPL Club Coach", "CSCS"],
    experience: "10 Years",
    specialization: "Powerlifting & Barbell Training",
    socials: { instagram: "#" }
  },
];

export default function TrainersPage() {
  return (
    <div className="pt-24 pb-24">
      <div className="bg-surface py-16 border-b border-border mb-16">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading text-5xl md:text-7xl text-foreground mb-4">
            MEET OUR <span className="text-primary">EXPERTS</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our elite team of trainers are here to guide, motivate, and push you to become the best version of yourself.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {trainers.map((trainer) => (
            <div key={trainer.name} className="flex flex-col bg-surface border border-border rounded-2xl overflow-hidden group">
              <div className="relative h-80 w-full overflow-hidden">
                <Image 
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              <div className="p-8 flex flex-col flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="font-heading text-3xl text-foreground">{trainer.name}</h2>
                    <p className="text-primary font-medium tracking-wide uppercase text-sm mt-1">{trainer.role}</p>
                  </div>
                  <div className="flex gap-2">
                    {trainer.socials.instagram && (
                      <a href={trainer.socials.instagram} className="text-muted-foreground hover:text-primary transition-colors">
                        <Instagram size={20} />
                      </a>
                    )}
                    {trainer.socials.twitter && (
                      <a href={trainer.socials.twitter} className="text-muted-foreground hover:text-primary transition-colors">
                        <Twitter size={20} />
                      </a>
                    )}
                    {trainer.socials.facebook && (
                      <a href={trainer.socials.facebook} className="text-muted-foreground hover:text-primary transition-colors">
                        <Facebook size={20} />
                      </a>
                    )}
                  </div>
                </div>
                
                <p className="text-muted-foreground mb-6 flex-1">
                  {trainer.bio}
                </p>
                
                <div className="space-y-4 pt-6 border-t border-border">
                  <div>
                    <h4 className="text-sm font-bold text-foreground/80 uppercase tracking-wider mb-2">Specialization</h4>
                    <p className="text-foreground/90">{trainer.specialization}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground/80 uppercase tracking-wider mb-2">Experience</h4>
                    <p className="text-foreground/90">{trainer.experience}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-foreground/80 uppercase tracking-wider mb-2">Certifications</h4>
                    <ul className="list-disc list-inside text-foreground/90 space-y-1">
                      {trainer.certifications.map((cert, index) => (
                        <li key={index} className="text-sm">{cert}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
