import { motion } from 'framer-motion';
import { BookOpen, Users, Trophy, GraduationCap, ChevronRight, CheckCircle,  ArrowRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { SEOHead } from './SEOHead';
import { ImagePlaceholder } from './ImagePlaceholder';
import { Button } from './Button';
import Image from 'next/image';


const SCHOOL_INFO = {
  name: "Greenfield International Academy",
  tagline: "Raising Future Leaders with Excellence and Integrity",
  address: "12 Admiralty Way, Lekki Phase 1, Lagos, Nigeria",
  phone: "+234 812 456 7890",
  email: "info@greenfieldacademy.edu.ng",
};


export const HomePage = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <SEOHead title="Home" description="Raising Future Leaders with Excellence and Integrity in Lekki, Lagos." />
    
    {/* Hero Section */}
    <section className="relative h-auto mt-12  py-16 sm:min-h-[600px] flex items-center justify-center bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-0">
        <ImagePlaceholder text="Hero Background Image (Campus/Students)" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-slate-900/70" />
      
      <div className="relative z-10 text-center px-4 max-w-7xl mx-auto">
        <motion.span 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="inline-block py-1 px-3 rounded-full bg-amber-500/20 text-amber-400 font-semibold text-sm mb-6 border border-amber-500/30"
        >
          Welcome to Greenfield  Academy
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-3xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight"
        >
          Raising Future Leaders with <span className="text-amber-400">Excellence</span> & Integrity
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-sm md:text-xl text-slate-300 mb-10 max-w-3xl mx-auto"
        >
          A premium educational environment in Lekki, Lagos, dedicated to nurturing brilliant minds, strong character, and global perspectives from Nursery to Secondary levels.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="flex  flex-row flex-wrap items-center max-sm:justify-between sm:justify-center gap-1 sm:gap-4"
        >
           <a href="#admissions">
          <Button variant="secondary" className="w-full sm:w-auto">
            Apply Now <ArrowRight className="w-5 h-5 ml-2" />
          </Button></a>

         <a href="#about">
          <Button variant="outline" className="w-full sm:w-auto !text-white !border-white hover:!bg-white/10" >
          Discover School
          </Button></a>
        </motion.div>
      </div>
    </section>

    {/* Quick Stats / Highlights */}
    <section className="py-12 bg-blue-900 relative z-20 -mt-8 mx-4 md:mx-12 lg:mx-24 rounded-2xl 
    shadow-2xl flex flex-wrap justify-around text-center border border-blue-800">
      {[
        { icon: Users, stat: "15+", label: "Years of Excellence" },
        { icon: BookOpen, stat: "100%", label: "Pass Rate" },
        { icon: Trophy, stat: "50+", label: "Awards Won" },
        { icon: GraduationCap, stat: "2000+", label: "Alumni Worldwide" },
      ].map((item, idx) => (
        <div key={idx} className="p-4 w-1/2 md:w-1/4">
          <item.icon className="w-8 h-8 text-amber-400 mx-auto mb-3" />
          <h3 className="text-3xl font-bold text-white mb-1">{item.stat}</h3>
          <p className="text-blue-200 text-sm">{item.label}</p>
        </div>
      ))}
    </section>

    {/* Academic Sections Preview */}
    <section className="py-12 bg-slate-50 px-4 md:px-12 lg:px-24">
      <div className="max-w-9xl mx-auto">
        <SectionHeading 
          centered 
          title="Our Academic Offerings" 
          subtitle="Comprehensive education tailored to every stage of your child's development." 
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Nursery School", age: "Ages 2 - 5", 
              desc: "A nurturing environment fostering curiosity and foundational skills through play-based learning.", 
              image: "/image1.png",
              color: "bg-emerald-500" },

            { title: "Primary School", age: "Ages 5 - 11", 
              desc: "Building strong academic fundamentals, critical thinking, and character development.",
              image: "/image2.png",
              color: "bg-blue-600" },

            { title: "Secondary School", age: "Ages 11 - 17", 
              desc: "Rigorous academic preparation for national and international examinations and future leadership.", 
              image: "/image3.png",
              color: "bg-indigo-700" }

          ].map((section, idx) => (
            <div key={idx} className="bg-white  rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="h-48 relative">
                {/* <ImagePlaceholder text={`${section.title} Image`} className="w-full h-full" /> */}

                <Image src={section.image} width={500} height={500}  alt={`${section.title} Image`} 
               className="w-full h-full" />

                
                <div className={`absolute top-4 right-4 ${section.color} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                  {section.age}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">{section.title}</h3>
                <p className="text-slate-600 mb-6 line-clamp-3">{section.desc}</p>
                 <a href="#academics">
                <button  className="text-blue-900 font-semibold flex items-center group-hover:text-amber-500 transition-colors">
                  Learn more <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </button></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-12 bg-white px-4 md:px-12 lg:px-24">
      <div className="max-w-9xl mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="lg:w-1/2">
          <SectionHeading title="Why Greenfield Academy?" subtitle="We provide more than just education; we provide a foundation for life." />
          <ul className="space-y-6">
            {[
              "World-class facilities and Smart classrooms",
              "Highly qualified and passionate educators",
              "Holistic approach integrating sports and arts",
              "Safe, secure, and serene learning environment in Lekki",
              "Strong moral compass and character education"
            ].map((item, idx) => (
              <li key={idx} className="flex items-start">
                <CheckCircle className="w-6 h-6 text-emerald-500 mr-4 flex-shrink-0 mt-0.5" />
                <span className="text-slate-700 text-lg">{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
             <a href="#about"><Button >Read Our Story</Button></a>
          </div>
        </div>
        <div className="lg:w-1/2 grid sm:grid-cols-2 gap-4">
          {/* <ImagePlaceholder text="Campus Facility" className="h-64  rounded-xl rounded-tl-[3rem]" />
          <ImagePlaceholder text="Students in Lab" className="h-64 rounded-xl rounded-br-[3rem] mt-8" /> */}

          
                <Image src={'/image4.png'} width={500} height={500}  alt={`Campus Facility`} 
               className="h-64  rounded-xl rounded-tl-[3rem]" />

               
                <Image src={'/image5.png'} width={500} height={500}  alt={`Students in Lab`} 
               className="h-64 rounded-xl rounded-br-[3rem] mt-8" />



        </div>
      </div>
    </section>

    {/* CTA Section */}
   
  </motion.div>
);