import { motion } from 'framer-motion';
import { Trophy, GraduationCap,  CheckCircle, Quote,} from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { SEOHead } from './SEOHead';
import { ImagePlaceholder } from './ImagePlaceholder';
import Image from 'next/image';


export const AboutPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-12 pb-12">
    <SEOHead title="About Us" description="Learn about the mission, vision, and core values of Greenfield International Academy." />
    
    <div className="bg-slate-900 text-white py-12 px-4 text-center">
      <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">About Greenfield</h1>
      <p className="text-lg text-slate-300 max-w-2xl mx-auto">A legacy of excellence, shaping the minds of tomorrow's leaders since our inception.</p>
    </div>

    <div className="max-w-9xl mx-auto px-4 md:px-12 py-12">
      <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <SectionHeading title="Our Story" />
          <p className="text-slate-600 mb-4 text-lg leading-relaxed">
            Founded in the heart of Lekki Phase 1, Greenfield International Academy was born out of a vision to provide world-class education that rivals the best international standards, while remaining deeply rooted in strong moral values and Nigerian heritage.
          </p>
          <p className="text-slate-600 text-lg leading-relaxed">
            Over the years, we have grown from a modest nursery to a fully-fledged educational institution, producing graduates who excel globally in academics, sports, and leadership.
          </p>
        </div>
       
        <Image src={'/image7.png'} width={500} height={500}  
        alt="Historical School Image" className="h-96 rounded-2xl w-full  shadow-xl" />

      </div>

      <div className="grid md:grid-cols-3 gap-8 mb-24">
        {[
          { title: "Our Vision", icon: Trophy, text: "To be the premier educational institution in Africa, raising global citizens equipped to lead with excellence and integrity." },
          { title: "Our Mission", icon: GraduationCap, text: "To provide a holistic, world-class education in a nurturing environment, empowering students to discover their potential and positively impact society." },
          { title: "Core Values", icon: CheckCircle, text: "Excellence, Integrity, Resilience, Empathy, and Innovation. These pillars guide every decision and interaction within our community." }
        ].map((item, idx) => (
          <div key={idx} className="bg-slate-50 p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <item.icon className="w-12 h-12 text-amber-500 mb-6" />
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">{item.title}</h3>
            <p className="text-slate-600 leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border-2 border-blue-100 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center">
        {/* <ImagePlaceholder text="Principal's Portrait" className="w-64 h-64 md:w-80 md:h-80 rounded-full 
        object-cover flex-shrink-0 border-4 border-white shadow-xl" /> */}

        
        <Image src={'/image11.png'} width={500} height={500}   alt="Principal's Portrait" 
        className="w-64 h-64 md:w-80 md:h-80 rounded-full 
        object-cover flex-shrink-0 border-4 border-white shadow-xl" />
                      
       
        <div>
          <Quote className="w-12 h-12 text-blue-200 mb-6" />
          <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Message from the Principal</h2>
          <p className="text-slate-700 text-lg italic mb-6">
            "At Greenfield, we do not just teach; we inspire. We believe that every child is uniquely gifted, and it is our solemn duty to provide the fertile ground for those gifts to flourish. We partner with parents to ensure that our students are not only intellectually robust but also emotionally intelligent and morally sound."
          </p>
          <div>
            <h4 className="font-bold text-slate-900 text-xl">Dr. (Mrs.) Olufunke Johnson</h4>
            <span className="text-slate-500">Principal, Greenfield International Academy</span>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);