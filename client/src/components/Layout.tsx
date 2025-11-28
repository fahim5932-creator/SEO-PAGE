import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, Download } from "lucide-react";
import { useState } from "react";
import logoImage from "@assets/generated_images/retro_superhero_bee_logo.png";
import { downloadTheme } from "@/lib/downloadTheme";
import { useToast } from "@/hooks/use-toast";

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => {
  const [location] = useLocation();
  const isActive = location === href;
  
  return (
    <Link href={href}>
      <a className={cn(
        "font-display text-xl uppercase tracking-wide hover:text-primary transition-colors relative group",
        isActive ? "text-primary" : "text-white"
      )}>
        {children}
        <span className={cn(
          "absolute -bottom-1 left-0 w-full h-1 bg-primary scale-x-0 transition-transform origin-left group-hover:scale-x-100",
          isActive && "scale-x-100"
        )} />
      </a>
    </Link>
  );
};

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const handleDownload = async () => {
    try {
      toast({
        title: "Preparing Download...",
        description: "Packaging your theme assets. Please wait.",
      });
      await downloadTheme();
      toast({
        title: "Download Started!",
        description: "Your WordPress theme package is ready.",
        className: "bg-primary text-black border-4 border-black font-bold"
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Could not generate theme package.",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-body overflow-x-hidden">
      {/* Top Bar */}
      <div className="bg-primary border-b-4 border-black py-2 px-4">
        <div className="container mx-auto flex justify-between items-center text-sm font-bold">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2"><Phone size={16} /> (555) BUZZ-NOW</span>
            <span className="flex items-center gap-2 hidden sm:flex"><Mail size={16} /> hero@thebuzzbuilders.com</span>
            <button onClick={handleDownload} className="flex items-center gap-2 ml-4 hover:underline decoration-2">
               <Download size={16} /> Download Theme
            </button>
          </div>
          <div className="flex gap-4">
             <Facebook size={18} className="hover:scale-110 transition-transform cursor-pointer" />
             <Twitter size={18} className="hover:scale-110 transition-transform cursor-pointer" />
             <Instagram size={18} className="hover:scale-110 transition-transform cursor-pointer" />
             <Linkedin size={18} className="hover:scale-110 transition-transform cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-black text-white border-b-4 border-black sticky top-0 z-50 shadow-xl">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/">
              <a className="flex items-center gap-3 group">
                <div className="w-12 h-12 bg-white rounded-full border-2 border-primary flex items-center justify-center overflow-hidden group-hover:rotate-12 transition-transform">
                   <img src={logoImage} alt="Buzz Builders Logo" className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-3xl leading-none text-primary text-shadow-sm">THE BUZZ</span>
                  <span className="font-display text-xl leading-none text-white">BUILDERS</span>
                </div>
              </a>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <NavLink href="/">Home</NavLink>
              <NavLink href="/services">Services</NavLink>
              <NavLink href="/pricing">Pricing</NavLink>
              <NavLink href="/blog">Blog</NavLink>
              <NavLink href="/about">About Us</NavLink>
              <Button className="bg-primary hover:bg-primary/90 text-black font-display text-xl border-2 border-white hover:scale-105 transition-transform shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] translate-y-0 hover:translate-y-[2px]">
                GET STARTED!
              </Button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden text-primary"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={32} /> : <Menu size={32} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-zinc-900 border-t-2 border-zinc-800 p-4 flex flex-col gap-4">
             <Link href="/"><a className="font-display text-xl text-white hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Home</a></Link>
             <Link href="/services"><a className="font-display text-xl text-white hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Services</a></Link>
             <Link href="/pricing"><a className="font-display text-xl text-white hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Pricing</a></Link>
             <Link href="/blog"><a className="font-display text-xl text-white hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>Blog</a></Link>
             <Link href="/about"><a className="font-display text-xl text-white hover:text-primary" onClick={() => setIsMobileMenuOpen(false)}>About Us</a></Link>
             <Button className="w-full bg-primary text-black font-display text-xl">GET STARTED!</Button>
          </div>
        )}
      </nav>

      <main className="flex-grow relative">
        {/* Halftone overlay for entire site texture */}
        <div className="absolute inset-0 pointer-events-none z-0 opacity-[0.03]" 
             style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '16px 16px' }}>
        </div>
        <div className="relative z-10">
          {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-white border-t-8 border-primary pt-16 pb-8 relative overflow-hidden">
        {/* Comic background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-black font-display text-xl border-2 border-white">B</div>
                <span className="font-display text-2xl text-primary">BUZZ BUILDERS</span>
              </div>
              <p className="text-zinc-400 leading-relaxed">
                Saving the internet from bad SEO, one ranking at a time. We are the superheroes of digital marketing.
              </p>
            </div>
            
            <div>
              <h3 className="font-display text-2xl text-white mb-6 border-b-2 border-primary inline-block pb-1">HQ Location</h3>
              <ul className="space-y-3 text-zinc-400">
                <li className="flex items-start gap-3">
                  <MapPin className="text-primary shrink-0 mt-1" size={18} />
                  <span>123 Hive Street,<br/>Metropolis City, NY 10012</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="text-primary shrink-0" size={18} />
                  <span>(555) BUZZ-NOW</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-primary shrink-0" size={18} />
                  <span>hero@thebuzzbuilders.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-2xl text-white mb-6 border-b-2 border-primary inline-block pb-1">Secret Base</h3>
              <ul className="space-y-2">
                <li><Link href="/"><a className="text-zinc-400 hover:text-primary transition-colors">Home Base</a></Link></li>
                <li><Link href="/services"><a className="text-zinc-400 hover:text-primary transition-colors">Our Superpowers</a></Link></li>
                <li><Link href="/pricing"><a className="text-zinc-400 hover:text-primary transition-colors">Hire A Hero</a></Link></li>
                <li><Link href="/blog"><a className="text-zinc-400 hover:text-primary transition-colors">Mission Logs</a></Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-display text-2xl text-white mb-6 border-b-2 border-primary inline-block pb-1">Join The League</h3>
              <p className="text-zinc-400 mb-4">Get the latest mission updates!</p>
              <div className="flex gap-2">
                <input type="email" placeholder="Email Address" className="bg-zinc-800 border-2 border-zinc-700 px-3 py-2 rounded-none w-full focus:border-primary focus:outline-none font-bold text-white" />
                <button className="bg-primary text-black font-display px-4 border-2 border-white hover:bg-white transition-colors">POW!</button>
              </div>
            </div>
          </div>
          
          <div className="border-t border-zinc-800 pt-8 text-center text-zinc-500 text-sm font-bold">
            &copy; {new Date().getFullYear()} THE BUZZ BUILDERS. ALL RIGHTS RESERVED. JUSTICE FOR YOUR RANKINGS!
          </div>
        </div>
      </footer>
    </div>
  );
}
