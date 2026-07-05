import Link from "next/link";
import { Dumbbell, MapPin, Phone, Mail } from "lucide-react";
import { siteConfig } from "@/config/site";

const Instagram = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const Facebook = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const Twitter = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

const Youtube = ({ size = 24 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
);

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-16 pb-8 border-t border-border">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
            <Link href="/" className="flex items-center gap-2 group mb-6 inline-flex">
              <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
                <Dumbbell size={24} />
              </div>
              <span className="font-heading text-2xl tracking-wider font-bold">FORGE FITNESS</span>
            </Link>
            <p className="text-muted-foreground mb-6">
              Stronger Every Day. Built for Champions. Join the most premium fitness facility in the city.
            </p>
            <div className="flex gap-4">
              <a href={siteConfig.socialMedia.instagram} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram size={20} />
              </a>
              <a href={siteConfig.socialMedia.facebook} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook size={20} />
              </a>
              <a href={siteConfig.socialMedia.twitter} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={20} />
              </a>
              <a href={siteConfig.socialMedia.youtube} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading text-xl font-semibold mb-6">QUICK LINKS</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/membership" className="text-muted-foreground hover:text-primary transition-colors">Membership</Link>
              </li>
              <li>
                <Link href="/programs" className="text-muted-foreground hover:text-primary transition-colors">Programs</Link>
              </li>
              <li>
                <Link href="/trainers" className="text-muted-foreground hover:text-primary transition-colors">Trainers</Link>
              </li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-heading text-xl font-semibold mb-6">PROGRAMS</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/programs#strength" className="text-muted-foreground hover:text-primary transition-colors">Strength Training</Link>
              </li>
              <li>
                <Link href="/programs#crossfit" className="text-muted-foreground hover:text-primary transition-colors">CrossFit</Link>
              </li>
              <li>
                <Link href="/programs#yoga" className="text-muted-foreground hover:text-primary transition-colors">Yoga & Mobility</Link>
              </li>
              <li>
                <Link href="/programs#hiit" className="text-muted-foreground hover:text-primary transition-colors">HIIT</Link>
              </li>
              <li>
                <Link href="/programs#personal-training" className="text-muted-foreground hover:text-primary transition-colors">Personal Training</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading text-xl font-semibold mb-6">CONTACT US</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="text-primary shrink-0" size={20} />
                <span className="text-muted-foreground">{siteConfig.address}</span>
              </li>
              <li className="flex gap-3">
                <Phone className="text-primary shrink-0" size={20} />
                <span className="text-muted-foreground">{siteConfig.phone}</span>
              </li>
              <li className="flex gap-3">
                <Mail className="text-primary shrink-0" size={20} />
                <span className="text-muted-foreground">{siteConfig.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
