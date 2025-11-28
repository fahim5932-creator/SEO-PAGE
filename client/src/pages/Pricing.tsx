import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Zap } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Sidekick",
      price: "$999",
      desc: "Perfect for local heroes just starting their patrol.",
      features: ["5 Blog Posts", "Basic Keyword Research", "Social Media Setup", "Monthly Report"],
      color: "bg-white",
      headerColor: "bg-zinc-200",
      buttonColor: "bg-zinc-800 text-white"
    },
    {
      name: "Superhero",
      price: "$2,499",
      desc: "For growing businesses ready to save the city.",
      features: ["15 Blog Posts", "Advanced Link Building", "Email Marketing Setup", "Weekly Strategy Calls", "Competitor Analysis"],
      color: "bg-white",
      headerColor: "bg-primary",
      popular: true,
      buttonColor: "bg-primary text-black"
    },
    {
      name: "Legend",
      price: "$4,999",
      desc: "Dominate the universe. Total market saturation.",
      features: ["Unlimited Content", "Premium PR Links", "Full Funnel Automation", "24/7 Priority Support", "Dedicated Account Manager"],
      color: "bg-white",
      headerColor: "bg-accent",
      buttonColor: "bg-accent text-white"
    }
  ];

  return (
    <Layout>
      <div className="py-24 container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="font-display text-6xl md:text-7xl mb-4">CHOOSE YOUR <span className="text-primary text-stroke-black">POWER LEVEL</span></h1>
          <p className="text-xl text-zinc-600 font-bold max-w-2xl mx-auto">Fair pricing. No hidden villains. Cancel anytime.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {plans.map((plan, i) => (
            <div key={i} className={`relative ${plan.popular ? 'transform md:-translate-y-8 z-10' : ''}`}>
              {plan.popular && (
                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-accent text-white px-6 py-2 font-display text-xl border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] rotate-2 z-20 whitespace-nowrap">
                  MOST POPULAR!
                </div>
              )}
              <Card className={`h-full border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] overflow-hidden flex flex-col`}>
                <div className={`${plan.headerColor} p-8 border-b-4 border-black text-center relative overflow-hidden`}>
                   <div className="absolute inset-0 opacity-10 halftone-bg"></div>
                   <h3 className="font-display text-4xl mb-2 relative z-10">{plan.name}</h3>
                   <div className="font-display text-5xl font-bold relative z-10">{plan.price}<span className="text-lg font-body text-black/60">/mo</span></div>
                </div>
                <CardContent className="p-8 flex-grow bg-white flex flex-col">
                  <p className="text-center font-bold mb-8 text-zinc-600">{plan.desc}</p>
                  <ul className="space-y-4 mb-8 flex-grow">
                    {plan.features.map((feature, j) => (
                      <li key={j} className="flex items-start gap-3 font-bold text-sm md:text-base">
                        <div className="bg-black text-white rounded-full p-1 shrink-0 mt-0.5">
                          <Check size={12} strokeWidth={4} />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button className={`w-full h-14 font-display text-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[2px] transition-all uppercase ${plan.buttonColor} hover:brightness-110`}>
                    Select {plan.name}
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
        
        <div className="mt-24 bg-zinc-100 border-4 border-black p-8 md:p-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
           <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="bg-secondary text-white p-6 rounded-full border-4 border-black shrink-0">
                <Zap size={48} />
              </div>
              <div>
                <h3 className="font-display text-3xl mb-2">Need a Custom Mission?</h3>
                <p className="font-bold text-zinc-600 mb-4">We build custom enterprise packages for global brands. Let's discuss your specific requirements in our secret lair.</p>
                <Button variant="link" className="text-black font-bold text-xl p-0 underline decoration-4 decoration-primary hover:text-primary">Contact Sales Team &rarr;</Button>
              </div>
           </div>
        </div>
      </div>
    </Layout>
  );
}
