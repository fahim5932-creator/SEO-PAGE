import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { PenTool, Link as LinkIcon, Mail, Megaphone, Search, BarChart2 } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "content",
      title: "Content Marketing",
      icon: <PenTool size={40} />,
      description: "We craft heroic stories that engage your audience and signal authority to search engines.",
      features: ["Blog Posts & Articles", "Whitepapers", "Video Scripts", "Infographics"],
      color: "bg-blue-100"
    },
    {
      id: "links",
      title: "Link Building",
      icon: <LinkIcon size={40} />,
      description: "Building alliances across the digital universe to boost your domain authority.",
      features: ["Guest Posting", "Broken Link Building", "PR Outreach", "Resource Page Links"],
      color: "bg-red-100"
    },
    {
      id: "email",
      title: "Email Marketing",
      icon: <Mail size={40} />,
      description: "Direct communication channels to your fan base that drive retention and sales.",
      features: ["Newsletter Campaigns", "Automated Flows", "List Segmentation", "A/B Testing"],
      color: "bg-yellow-100"
    },
    {
      id: "lead-gen",
      title: "Lead Generation",
      icon: <Megaphone size={40} />,
      description: "Attracting potential customers like a superhero landing attracts applause.",
      features: ["Landing Pages", "Lead Magnets", "PPC Management", "Conversion Optimization"],
      color: "bg-green-100"
    },
    {
      id: "seo-audit",
      title: "SEO Audits",
      icon: <Search size={40} />,
      description: "X-ray vision for your website. We find the technical issues holding you back.",
      features: ["Technical SEO", "Site Speed Optimization", "Mobile Friendliness", "Schema Markup"],
      color: "bg-purple-100"
    },
    {
      id: "analytics",
      title: "Analytics & Reporting",
      icon: <BarChart2 size={40} />,
      description: "No secrets. Full transparency on how our mission is progressing.",
      features: ["Custom Dashboards", "Monthly Reports", "ROI Tracking", "Goal Setup"],
      color: "bg-orange-100"
    }
  ];

  return (
    <Layout>
      <div className="py-24 container mx-auto px-4">
        <div className="text-center mb-20">
          <h1 className="font-display text-6xl mb-6">OUR <span className="text-accent text-stroke-black">UTILITY BELT</span></h1>
          <p className="text-xl text-zinc-600 font-bold max-w-3xl mx-auto">
            Every superhero needs the right gadgets. We've got a complete arsenal of digital marketing tools to defeat your competition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {services.map((service) => (
            <div key={service.id} className="group">
              <Card className="h-full border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all overflow-visible">
                <div className="flex flex-col md:flex-row h-full">
                  <div className={`w-full md:w-32 ${service.color} border-b-4 md:border-b-0 md:border-r-4 border-black flex items-center justify-center p-8`}>
                    <div className="bg-white p-4 rounded-full border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-12 transition-transform">
                      {service.icon}
                    </div>
                  </div>
                  <CardContent className="p-8 flex-grow bg-white">
                    <h3 className="font-display text-3xl mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                    <p className="text-zinc-600 font-medium mb-6 text-lg">{service.description}</p>
                    
                    <div className="bg-zinc-50 p-4 rounded border-2 border-dashed border-zinc-300">
                      <h4 className="font-display text-sm text-zinc-400 mb-2 uppercase tracking-widest">Includes:</h4>
                      <div className="grid grid-cols-2 gap-2">
                        {service.features.map((feat, k) => (
                          <div key={k} className="flex items-center gap-2 text-sm font-bold">
                            <div className="w-2 h-2 bg-black rounded-full"></div>
                            {feat}
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
