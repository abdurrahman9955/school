import { motion } from 'framer-motion';
import { Phone, Mail, ArrowRight, FileText, Download} from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { SEOHead } from './SEOHead';



export const AdmissionsPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-12 pb-12 bg-slate-50 min-h-screen">
    <SEOHead title="Admissions" description="Learn about the admissions process at Greenfield International Academy." />
    
    <div className="max-w-9xl mx-auto px-4 md:px-12 py-12">
      <SectionHeading centered title="Join the Greenfield Family" subtitle="A simple, transparent process to secure your child's future." />

      <div className="grid lg:grid-cols-3 gap-12 mt-16">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-md">
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-8">Admission Process</h3>
            
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
              {[
                { step: "01", title: "Obtain Application Form", desc: "Download the form online or purchase it at the school's administrative office." },
                { step: "02", title: "Submit Documents", desc: "Submit the completed form along with past academic records, birth certificate, and passport photographs." },
                { step: "03", title: "Entrance Assessment", desc: "Candidates will be scheduled for a standardized assessment in Math and English." },
                { step: "04", title: "Interview & Offer", desc: "Successful candidates and parents will be invited for a brief interview before an admission offer is made." }
              ].map((item, idx) => (
                <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-blue-900 text-amber-400 font-bold shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                    {item.step}
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm">
                    <h4 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h4>
                    <p className="text-slate-600 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-blue-900 text-white rounded-3xl p-8 shadow-xl">
            <h3 className="text-2xl font-serif font-bold mb-6">Quick Links</h3>
            <div className="space-y-4">
              <button className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 p-4 rounded-xl transition-colors text-left">
                <span className="flex items-center"><FileText className="w-5 h-5 mr-3 text-amber-400" /> Download Form</span>
                <Download className="w-4 h-4" />
              </button>
              <button className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 p-4 rounded-xl transition-colors text-left">
                <span className="flex items-center"><FileText className="w-5 h-5 mr-3 text-amber-400" /> Fee Structure</span>
                <Download className="w-4 h-4" />
              </button>
              <button className="w-full flex items-center justify-between bg-amber-500 text-slate-900 hover:bg-amber-400 p-4 rounded-xl transition-colors text-left font-bold mt-4 shadow-lg">
                <span className="flex items-center">Apply Online Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-md border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Need Help?</h3>
            <p className="text-slate-600 mb-6 text-sm">Our admissions team is available to assist you from Monday to Friday, 8:00 AM - 4:00 PM.</p>
            <div className="flex items-center mb-3">
              <Phone className="w-5 h-5 text-blue-900 mr-3" />
              <span className="text-slate-700 font-medium">+234 812 456 7890</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-5 h-5 text-blue-900 mr-3" />
              <span className="text-slate-700 font-medium">admissions@greenfield.edu.ng</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);