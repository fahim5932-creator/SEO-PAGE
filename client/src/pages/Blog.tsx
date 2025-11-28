import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Calendar, User } from "lucide-react";

export default function Blog() {
  const posts = [
    {
      title: "How to Defeat the Algorithm Update of Doom",
      excerpt: "Google's latest update is wreaking havoc on the city. Here is your survival guide.",
      author: "Captain Content",
      date: "Nov 28, 2025",
      category: "SEO Strategy",
      imageColor: "bg-red-500"
    },
    {
      title: "The Secret Origin of Backlinks",
      excerpt: "Where do they come from? Why are they so powerful? We reveal the truth.",
      author: "Link Lad",
      date: "Nov 25, 2025",
      category: "Link Building",
      imageColor: "bg-blue-500"
    },
    {
      title: "Email Subject Lines That Mind Control",
      excerpt: "Write subject lines so good, they simply have to be opened. No telepathy required.",
      author: "The Messenger",
      date: "Nov 20, 2025",
      category: "Email Marketing",
      imageColor: "bg-yellow-500"
    },
    {
      title: "Keyword Research: Finding the Invisible",
      excerpt: "Uncover the keywords your competitors don't even know exist yet.",
      author: "Search Sentinel",
      date: "Nov 15, 2025",
      category: "Research",
      imageColor: "bg-purple-500"
    }
  ];

  return (
    <Layout>
      <div className="bg-zinc-100 border-b-4 border-black py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-display text-6xl mb-4">MISSION <span className="text-primary">LOGS</span></h1>
          <p className="text-xl font-bold text-zinc-500">Latest intel from the front lines of digital marketing.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {posts.map((post, i) => (
            <article key={i} className="bg-white border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-all flex flex-col h-full">
              <div className={`h-64 ${post.imageColor} border-b-4 border-black relative overflow-hidden group`}>
                 <div className="absolute inset-0 opacity-20 halftone-bg"></div>
                 <div className="absolute top-4 left-4 bg-white px-3 py-1 border-2 border-black font-display text-sm uppercase shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                   {post.category}
                 </div>
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-6xl text-black/20 transform -rotate-12 group-hover:scale-125 transition-transform duration-500">POW!</span>
                 </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h2 className="font-display text-3xl mb-4 leading-tight hover:text-primary cursor-pointer transition-colors">{post.title}</h2>
                <p className="text-zinc-600 font-medium mb-6 flex-grow">{post.excerpt}</p>
                
                <div className="flex items-center justify-between pt-6 border-t-2 border-zinc-100 mt-auto">
                  <div className="flex items-center gap-4 text-sm font-bold text-zinc-500">
                    <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                    <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                  </div>
                  <Button variant="link" className="text-black font-display uppercase p-0 hover:text-accent">Read Issue &rarr;</Button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <Button className="bg-black text-white font-display text-xl px-8 py-6 border-4 border-transparent hover:bg-primary hover:text-black hover:border-black transition-all">
            Load More Issues
          </Button>
        </div>
      </div>
    </Layout>
  );
}
