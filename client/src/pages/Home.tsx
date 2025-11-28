import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Target, BarChart, Users, Star, CheckCircle, Mail } from "lucide-react";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/comic_book_cityscape_hero_background.png";

const ComicBubble = ({ children, className, tailPosition = "bottom-left" }: { children: React.ReactNode, className?: string, tailPosition?: string }) => (
  <div className={`relative bg-white border-4 border-black p-6 rounded-[2rem] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] ${className}`}>
    {children}
    {/* Tail implementation would go here, simplified for now */}
  </div>
);

export default function Home() {
  return (
    <Layout>
      {/* HERO SECTION */}
      <section className="relative bg-secondary overflow-hidden border-b-8 border-black">
        <div className="absolute inset-0 z-0 opacity-50">
            <img src={heroBg} alt="Cityscape" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-secondary/30 z-0 mix-blend-multiply"></div>
        
        <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 space-y-8">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-block bg-primary px-4 py-2 border-4 border-black transform -rotate-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <span className="font-display text-xl md:text-2xl font-bold tracking-wider">SEO PROBLEMS? FEAR NOT!</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="font-display text-6xl md:text-8xl text-white drop-shadow-[4px_4px_0px_#000] leading-none"
              >
                WE SAVE YOUR <br/><span className="text-primary text-stroke-black">RANKINGS!</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl text-white font-bold bg-black/50 p-4 border-l-4 border-primary backdrop-blur-sm max-w-lg"
              >
                The Buzz Builders are here to fight low traffic, invisible keywords, and evil algorithms.
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button className="h-16 px-8 text-2xl bg-accent hover:bg-accent/90 text-white border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[3px] transition-all font-display uppercase">
                  Join the Fight!
                </Button>
                <Button className="h-16 px-8 text-2xl bg-white hover:bg-gray-100 text-black border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[3px] transition-all font-display uppercase">
                  Our Powers
                </Button>
              </motion.div>
            </div>
            
            {/* Hero Graphic/Mascot Area */}
            <div className="w-full md:w-1/2 relative">
               {/* Ideally another generated image of the mascot flying here */}
               <motion.div 
                 animate={{ y: [-10, 10, -10] }}
                 transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                 className="relative z-10"
               >
                  <ComicBubble className="mb-8 w-64 ml-auto transform rotate-3">
                    <p className="font-display text-xl text-center">"I smell a broken backlink!"</p>
                  </ComicBubble>
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAR */}
      <div className="bg-primary border-b-8 border-black py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
             {[
               { label: "Clients Saved", value: "500+" },
               { label: "Links Built", value: "10k+" },
               { label: "Traffic Boost", value: "300%" },
               { label: "Villains Defeated", value: "Zero" }
             ].map((stat, i) => (
               <div key={i} className="flex flex-col items-center">
                 <span className="font-display text-4xl md:text-5xl text-black drop-shadow-sm">{stat.value}</span>
                 <span className="font-bold uppercase tracking-widest text-sm md:text-base">{stat.label}</span>
               </div>
             ))}
          </div>
        </div>
      </div>

      {/* SERVICES PREVIEW */}
      <section className="py-24 bg-background relative">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
             <h2 className="font-display text-5xl md:text-6xl inline-block border-b-8 border-accent px-4 pb-2 transform -rotate-1">OUR SUPERPOWERS</h2>
             <p className="text-xl max-w-2xl mx-auto text-zinc-600">We don't just do SEO, we perform miracles. Check out our utility belt of digital marketing tools.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Content Marketing", icon: <Zap size={48} />, desc: "Words that punch hard and convert.", color: "bg-blue-400" },
              { title: "Link Building", icon: <Target size={48} />, desc: "Forging alliances across the web.", color: "bg-red-400" },
              { title: "Email Marketing", icon: <Mail size={48} />, desc: "Direct lines to your fans.", color: "bg-yellow-400" },
              { title: "Lead Gen", icon: <Users size={48} />, desc: "Gathering an army of customers.", color: "bg-green-400" },
            ].map((service, i) => (
              <Card key={i} className="border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-2 transition-all overflow-hidden group">
                <div className={`${service.color} p-8 border-b-4 border-black flex justify-center items-center group-hover:scale-110 transition-transform duration-300`}>
                  <div className="text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                    {service.icon}
                  </div>
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="font-display text-2xl mb-2">{service.title}</h3>
                  <p className="text-zinc-600 font-medium">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link href="/services">
              <a className="inline-flex items-center gap-2 font-display text-2xl text-primary bg-black px-8 py-4 hover:bg-zinc-800 transition-colors rounded-full border-4 border-primary">
                SEE ALL POWERS <ArrowRight />
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-black text-white border-y-8 border-primary relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="w-full h-full" style={{backgroundImage: 'radial-gradient(circle, #444 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>
         </div>
         
         <div className="container mx-auto px-4 relative z-10">
            <h2 className="font-display text-5xl text-center mb-16 text-primary">CITIZENS SAVED</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { name: "Lois L.", role: "News Blog", quote: "My traffic was plummeting until Buzz Builders swooped in!" },
                 { name: "Bruce W.", role: "Tech CEO", quote: "They built links faster than I could build gadgets. Incredible." },
                 { name: "Diana P.", role: "Museum Curator", quote: "Historic results. Our artifacts are finally being seen online." }
               ].map((t, i) => (
                 <div key={i} className="relative pt-8">
                    <div className="bg-white text-black p-6 rounded-lg border-4 border-primary relative">
                       <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-accent w-12 h-12 flex items-center justify-center rounded-full border-4 border-black text-white">
                          <Star fill="white" size={20} />
                       </div>
                       <p className="font-display text-xl mb-4">"{t.quote}"</p>
                       <div className="border-t-2 border-zinc-200 pt-4 font-bold uppercase text-zinc-500 text-sm">
                          {t.name} - <span className="text-primary">{t.role}</span>
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-accent border-b-8 border-black text-center">
         <div className="container mx-auto px-4">
            <h2 className="font-display text-6xl md:text-8xl text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-8">NEED A HERO?</h2>
            <p className="text-xl font-bold text-white mb-12 max-w-2xl mx-auto">Don't let your competitors steal your glory. Signal The Buzz Builders today!</p>
            <Button className="h-20 px-12 text-3xl bg-primary hover:bg-white text-black border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[4px] transition-all font-display uppercase">
               START YOUR MISSION
            </Button>
         </div>
      </section>
    </Layout>
  );
}
