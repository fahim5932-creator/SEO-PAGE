import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <Layout>
      {/* Origin Story */}
      <div className="py-24 container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-16">
           <div className="w-full md:w-1/2 relative">
              <div className="aspect-square bg-primary border-4 border-black shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
                 <div className="absolute inset-0 opacity-20 halftone-bg"></div>
                 <div className="absolute inset-0 flex items-center justify-center text-center p-8">
                    <h3 className="font-display text-6xl text-black/80 rotate-[-5deg]">ORIGIN STORY</h3>
                 </div>
              </div>
           </div>
           <div className="w-full md:w-1/2 space-y-6">
              <h1 className="font-display text-6xl">WHO ARE THE <br/><span className="text-secondary text-stroke-black">BUZZ BUILDERS?</span></h1>
              <p className="text-xl font-bold text-zinc-600">It started with a single broken link...</p>
              <p className="text-lg text-zinc-600 leading-relaxed">
                In a digital world plagued by keyword stuffing and black hat villains, a team of specialists assembled with one goal: to restore justice to the SERPs. We believe that great content should be rewarded, not buried on page 2.
              </p>
              <p className="text-lg text-zinc-600 leading-relaxed">
                Founded in 2020, The Buzz Builders has grown from a small hideout to a global headquarters, helping hundreds of businesses reclaim their rightful place at the top of the search results.
              </p>
              <div className="pt-4">
                <h3 className="font-display text-2xl mb-4">OUR CODE:</h3>
                <ul className="space-y-2 font-bold">
                   <li className="flex items-center gap-2"><span className="text-primary text-2xl">•</span> Truth in Reporting</li>
                   <li className="flex items-center gap-2"><span className="text-primary text-2xl">•</span> Justice for Users</li>
                   <li className="flex items-center gap-2"><span className="text-primary text-2xl">•</span> The American Way (of White Hat SEO)</li>
                </ul>
              </div>
           </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="bg-secondary py-24 border-y-8 border-black">
         <div className="container mx-auto px-4">
            <h2 className="font-display text-5xl text-white text-center mb-16 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">THE LEAGUE OF EXPERTS</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               {[
                  { name: "Alex 'The Architect'", role: "Strategy Lead", color: "bg-yellow-400" },
                  { name: "Sarah 'Scribe'", role: "Content Director", color: "bg-red-400" },
                  { name: "Mike 'The Connector'", role: "Outreach Head", color: "bg-blue-400" },
                  { name: "Jen 'Tech-Titan'", role: "Technical SEO", color: "bg-purple-400" },
               ].map((member, i) => (
                  <div key={i} className="group">
                     <div className={`${member.color} aspect-[3/4] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] mb-4 relative overflow-hidden group-hover:-translate-y-2 transition-transform`}>
                        <div className="absolute inset-0 flex items-end justify-center pb-0">
                           <div className="w-3/4 h-3/4 bg-black/20 rounded-t-full backdrop-blur-sm"></div>
                           {/* Placeholder for team photo */}
                        </div>
                     </div>
                     <h3 className="font-display text-2xl text-white text-center uppercase">{member.name}</h3>
                     <p className="text-center text-white/80 font-bold uppercase tracking-widest text-sm">{member.role}</p>
                  </div>
               ))}
            </div>
         </div>
      </div>

      {/* Contact */}
      <div className="py-24 bg-white text-center container mx-auto px-4">
         <h2 className="font-display text-5xl mb-8">READY TO JOIN FORCES?</h2>
         <p className="text-xl font-bold text-zinc-600 mb-8">Our hotline is open. No signal lamp required.</p>
         <Button className="bg-primary text-black font-display text-2xl px-12 py-8 border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[4px] transition-all">
            CONTACT US NOW
         </Button>
      </div>
    </Layout>
  );
}
