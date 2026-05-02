import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { SEOHead } from './SEOHead';



const TESTIMONIALS = [
  {
    author: "Mrs. Adebayo",
    role: "Parent (Primary Section)",
    text: "The transformation I have seen in my daughter's confidence and academic performance since joining Greenfield is astounding. The teachers truly care."
  },
  {
    author: "Mr. Chukwuemeka",
    role: "Parent (Secondary Section)",
    text: "Greenfield provides the perfect balance of discipline, academic rigor, and character development. I couldn't have asked for a better environment for my son."
  },
  {
    author: "Aisha M.",
    role: "Alumni (Class of 2024)",
    text: "The leadership skills and global perspective I gained at Greenfield helped me secure a scholarship to my dream university. Forever grateful!"
  }
];


export const TestimonialsPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-12 pb-12">
    <SEOHead title="Testimonials" description="What parents and students say about Greenfield International Academy." />
    
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-12">
      <SectionHeading centered title="Hear From Our Community" subtitle="We take pride in the positive impact we make on our students and their families." />

      <div className="grid md:grid-cols-3 gap-8 mt-12">
        {TESTIMONIALS.map((testimonial, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl shadow-lg border border-slate-100 relative">
            <Quote className="w-10 h-10 text-amber-200 absolute top-6 right-6" />
            <div className="flex items-center mb-6">
              <div className="w-14 h-14 bg-slate-200 rounded-full mr-4 flex items-center justify-center text-slate-500 font-bold text-xl">
                {testimonial.author.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-slate-900">{testimonial.author}</h4>
                <p className="text-xs text-amber-600 font-semibold">{testimonial.role}</p>
              </div>
            </div>
            <p className="text-slate-600 italic leading-relaxed relative z-10">"{testimonial.text}"</p>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);
