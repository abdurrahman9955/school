import { motion } from 'framer-motion';
import { ArrowRight, Calendar } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { SEOHead } from './SEOHead';
import { ImagePlaceholder } from './ImagePlaceholder';
import Image from 'next/image';



const NEWS_POSTS = [
  {
    id: 1,
    title: "Greenfield Students Excel in National Math Olympiad",
    date: "May 12, 2026",
    excerpt: "Three of our secondary students have secured top positions in the recent National Mathematics Olympiad held in Abuja.",
    category: "Academic Achievement",
    image: "/image9.png"
  },
  {
    id: 2,
    title: "Upcoming Inter-House Sports Competition",
    date: "April 28, 2026",
    excerpt: "Join us for our annual Inter-House Sports competition. It promises to be a day of thrilling athletic displays and school spirit.",
    category: "Events",
    image: "/image5.png"
  },
  {
    id: 3,
    title: "New State-of-the-Art STEM Lab Commissioned",
    date: "April 15, 2026",
    excerpt: "We are proud to announce the opening of our newly upgraded STEM laboratory, equipped with robotics kits and 3D printers.",
    category: "Campus News",
    image: "/image10.png"
  }
];


export const NewsPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-12 pb-12">
    <SEOHead title="News & Events" description="Latest updates, news, and events from Greenfield International Academy." />
    
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-12">
      <SectionHeading title="News & Events" subtitle="Stay updated with the latest happenings in our vibrant school community." />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {NEWS_POSTS.map((post) => (
          <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 hover:shadow-xl transition-all group flex flex-col">
            <div className="h-48 overflow-hidden">
              {/* <ImagePlaceholder text="News Article Image" 
              className="w-full h-full transform group-hover:scale-105 transition-transform duration-500" /> */}

              
              <Image src={post.image} width={500} height={500}   alt="News Article Image" 
              className="w-full h-full transform group-hover:scale-105 transition-transform duration-500" />
              

            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold text-amber-500 uppercase tracking-wider">{post.category}</span>
                <span className="text-xs text-slate-400 flex items-center"><Calendar className="w-3 h-3 mr-1" /> {post.date}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-900 transition-colors">{post.title}</h3>
              <p className="text-slate-600 text-sm mb-6 flex-1">{post.excerpt}</p>
              <button className="text-blue-900 font-semibold text-sm flex items-center group-hover:text-amber-500 transition-colors mt-auto">
                Read Full Story <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);
