import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { SEOHead } from './SEOHead';
import { Button } from './Button';



const FAQS = [
  {
    question: "What is the admission process?",
    answer: "Our admission process involves purchasing an application form, completing an entrance assessment, and a brief interview with the parents and child."
  },
  {
    question: "Do you offer extracurricular activities?",
    answer: "Yes, we offer a wide range of activities including coding club, ballet, swimming, music, chess, and various sports to ensure a well-rounded education."
  },
  {
    question: "What curriculum do you follow?",
    answer: "We offer a blended curriculum integrating the Nigerian curriculum with British and international standards, preparing students for exams like WAEC, NECO, and IGCSE."
  },
  {
    question: "Is there a school bus service?",
    answer: "Yes, we provide safe, air-conditioned bus services covering Lekki Phase 1, Victoria Island, Ikoyi, and select mainland areas."
  }
];


export const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} 
    className="pt-12 pb-12 bg-slate-50 min-h-screen">
      <SEOHead title="FAQs" description="Frequently asked questions about admissions, fees, and curriculum at Greenfield." />
      
      <div className="max-w-5xl mx-auto px-4 md:px-12 py-12">
        <SectionHeading centered title="Frequently Asked Questions" />

        <div className="space-y-4 mt-12">
          {FAQS.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              <button 
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
              >
                <span className="font-bold text-slate-900 text-lg">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-blue-900 transition-transform duration-300 ${openIndex === idx ? 'transform rotate-180' : ''}`} />
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: 'auto', opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-5 text-slate-600"
                  >
                    <p>{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-slate-600 mb-4">Still have questions?</p>
           <a href="#contact"><Button variant="outline">Contact Support</Button></a>
        </div>
      </div>
    </motion.div>
  );
};