"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { siteConfig } from "@/config/site";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setIsSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || "An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-24 pb-24">
      <div className="bg-surface py-20 border-b border-border mb-16 relative overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1571019614242-c5c5adee9f50?q=80&w=2070&auto=format&fit=crop')" }}
        />
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <h1 className="font-heading text-5xl md:text-7xl text-foreground mb-4">
            GET IN <span className="text-primary">TOUCH</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have questions about memberships, classes, or personal training? We're here to help you get started.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 max-w-6xl mx-auto mb-20">
          {/* Contact Information */}
          <div className="w-full lg:w-1/3 space-y-8">
            <div>
              <h2 className="font-heading text-3xl mb-6">CONTACT INFO</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Location</h4>
                    <p className="text-muted-foreground">{siteConfig.address}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Phone</h4>
                    <p className="text-muted-foreground">{siteConfig.phone}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Email</h4>
                    <p className="text-muted-foreground">{siteConfig.email}</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Clock className="text-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold mb-1">Hours</h4>
                    <p className="text-muted-foreground">
                      <strong>Members:</strong> {siteConfig.workingHours.members}<br />
                      <strong>Staffed:</strong> {siteConfig.workingHours.staffedWeekdays}<br />
                      <strong>Staffed:</strong> {siteConfig.workingHours.staffedWeekends}
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="p-6 bg-surface border border-border rounded-xl">
              <h3 className="font-heading text-xl mb-2">FREE TRIAL PASS</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Local residents can claim a 3-day pass to try out our facility.
              </p>
              <Button className="w-full font-bold tracking-wider">CLAIM PASS</Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-2/3 bg-surface p-8 md:p-10 rounded-2xl border border-border">
            <h2 className="font-heading text-3xl mb-8">SEND A MESSAGE</h2>
            
            {isSubmitted ? (
              <div className="bg-primary/10 border border-primary/20 rounded-xl p-8 text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-muted-foreground mb-6">
                  Thank you for reaching out. A member of our team will get back to you within 24 hours.
                </p>
                <Button 
                  variant="outline" 
                  onClick={() => setIsSubmitted(false)}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {errorMsg && (
                  <div className="bg-destructive/10 border border-destructive/20 text-destructive p-4 rounded-md text-sm">
                    {errorMsg}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                    <Input 
                      id="name" 
                      name="name" 
                      placeholder="John Doe" 
                      required 
                      value={formData.name}
                      onChange={handleChange}
                      className="bg-background"
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      placeholder="john@example.com" 
                      required 
                      value={formData.email}
                      onChange={handleChange}
                      className="bg-background"
                      disabled={isSubmitting}
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                  <Input 
                    id="subject" 
                    name="subject" 
                    placeholder="Membership Inquiry" 
                    required 
                    value={formData.subject}
                    onChange={handleChange}
                    className="bg-background"
                    disabled={isSubmitting}
                  />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">Message</label>
                  <Textarea 
                    id="message" 
                    name="message" 
                    placeholder="How can we help you?" 
                    rows={6} 
                    required 
                    value={formData.message}
                    onChange={handleChange}
                    className="bg-background resize-none"
                    disabled={isSubmitting}
                  />
                </div>
                
                <Button type="submit" size="lg" className="w-full md:w-auto font-bold tracking-wider" disabled={isSubmitting}>
                  {isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps Section */}
        <div className="w-full max-w-6xl mx-auto rounded-2xl overflow-hidden border border-border relative">
          <div className="absolute top-4 right-4 z-10 hidden md:block">
            <a 
              href={siteConfig.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground font-bold px-6 py-3 rounded-md shadow-lg hover:bg-primary/90 transition-colors"
            >
              <ExternalLink size={20} />
              GET DIRECTIONS
            </a>
          </div>
          <iframe 
            src={siteConfig.mapEmbedUrl} 
            width="100%" 
            height="450" 
            style={{ border: 0, filter: "grayscale(1) invert(0.9) contrast(1.2)" }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full object-cover"
          />
          <div className="p-4 bg-surface flex md:hidden justify-center border-t border-border">
            <a 
              href={siteConfig.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground font-bold px-6 py-3 rounded-md w-full"
            >
              <ExternalLink size={20} />
              GET DIRECTIONS
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
