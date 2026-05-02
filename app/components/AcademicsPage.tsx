import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen,  CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { SectionHeading } from './SectionHeading';
import { SEOHead } from './SEOHead';
import { ImagePlaceholder } from './ImagePlaceholder';
import Image from 'next/image';

export const AcademicsPage = () => {
  const [activeTab, setActiveTab] = useState('nursery');

  const tabs = [
    { id: 'nursery', label: 'Nursery School' },
    { id: 'primary', label: 'Primary School' },
    { id: 'secondary', label: 'Secondary School' },
  ];

  const content: any = {
    nursery: {
      title: "Early Years Foundation (Nursery)",
      subtitle: "Ages 2 - 5 Years",
      desc: "Our Early Years program provides a safe, stimulating, and joyous environment where children take their first structured steps in learning. We utilize a blend of the Montessori method and the Early Years Foundation Stage (EYFS) framework.",
      highlights: ["Play-based learning approach", "Phonics and early numeracy", "Sensory and motor skills development", "Introduction to French & Music"],
      color: "emerald"
    },
    primary: {
      title: "Primary Education",
      subtitle: "Ages 5 - 11 Years",
      desc: "The Primary section focuses on building a solid academic foundation. We employ an integrated curriculum that challenges students to think critically, solve problems, and communicate effectively.",
      highlights: ["Core subjects: Math, English, Science", "Coding and Digital Literacy", "Nigerian and British Curriculum integration", "Extracurricular clubs (Chess, Debate, Ballet)"],
      color: "blue"
    },
    secondary: {
      title: "Secondary & College Preparatory",
      subtitle: "Ages 11 - 17 Years",
      desc: "Our Secondary school offers a rigorous academic program designed to prepare students for top universities globally. We emphasize independent research, leadership, and community service.",
      highlights: ["Preparation for WAEC, NECO, and IGCSE", "Advanced STEM laboratories", "Career counseling and university placement", "Leadership and entrepreneurship programs"],
      color: "indigo"
    }
  };

  const activeContent = content[activeTab];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-12 pb-12">
      <SEOHead title="Academics" description="Explore the curriculum and academic structure for Nursery, Primary, and Secondary levels at Greenfield." />
      
      <div className="max-w-9xl mx-auto px-4 md:px-12 py-12">
        <SectionHeading centered title="Academic Excellence" subtitle="Discover our tailored learning approaches for every stage of development." />

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-2 max-sm:w-full rounded-xl font-bold text-lg transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-blue-900 text-white shadow-lg scale-105' 
                  : 'bg-slate-300 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-12 items-center bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100"
          >
            <div>
              <span className={`inline-block px-4 py-1 rounded-full text-sm font-bold mb-4 bg-${activeContent.color}-100 text-${activeContent.color}-700`}>
                {activeContent.subtitle}
              </span>
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-6">{activeContent.title}</h2>
              <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                {activeContent.desc}
              </p>
              
              <h4 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-amber-500" /> Curriculum Highlights
              </h4>
              <ul className="space-y-3 mb-8">
                {activeContent.highlights.map((highlight: string, idx: number) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle className={`w-5 h-5 text-${activeContent.color}-500 mr-3 flex-shrink-0 mt-0.5`} />
                    <span className="text-slate-700">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="grid gap-4">
              
              <Image src={'/image3.png'} width={500} height={500}  
              alt={`${activeContent.title} Classroom`} className="h-64 rounded-2xl w-full" />

              <div className="grid grid-cols-2 gap-4">
               
              <Image src={'/image10.png'} width={500} height={500}  
              alt={`Student Activity`} className="h-40 rounded-2xl" />

              
              <Image src={'/image5.png'} width={500} height={500}  
              alt={`Facility`} className="h-40 rounded-2xl" />

              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};