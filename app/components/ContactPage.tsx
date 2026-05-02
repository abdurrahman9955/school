import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { SEOHead } from './SEOHead';
import { Button } from './Button';

// --- MOCK DATA ---

const SCHOOL_INFO = {
  name: "Greenfield International Academy",
  tagline: "Raising Future Leaders with Excellence and Integrity",
  address: "12 Admiralty Way, Lekki Phase 1, Lagos, Nigeria",
  phone: "+234 812 456 7890",
  email: "info@greenfieldacademy.edu.ng",
};


export const ContactPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-12 pb-12">
    <SEOHead title="Contact Us" description="Get in touch with Greenfield International Academy." />
    
    <div className="max-w-9xl mx-auto px-4 md:px-12 py-12">
      <SectionHeading centered title="Get In Touch" subtitle="We'd love to hear from you. Reach out to us for any inquiries." />

      <div className="grid lg:grid-cols-2 gap-16 mt-12">

        
        <div className="space-y-8">
          <div className="bg-blue-900 text-white p-8 rounded-3xl shadow-xl">
            <h3 className="text-2xl font-serif font-bold mb-8">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-amber-400 mr-4 mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-lg">Our Campus</h4>
                  <p className="text-blue-200">{SCHOOL_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start">
                <Phone className="w-6 h-6 text-amber-400 mr-4 mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-lg">Phone Number</h4>
                  <p className="text-blue-200">{SCHOOL_INFO.phone}</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail className="w-6 h-6 text-amber-400 mr-4 mt-1 shrink-0" />
                <div>
                  <h4 className="font-bold text-lg">Email Address</h4>
                  <p className="text-blue-200">{SCHOOL_INFO.email}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-44 rounded-3xl overflow-hidden shadow-md border border-slate-100">
            {/* Map Placeholder */}
            <div className="w-full h-full bg-slate-200 flex flex-col items-center justify-center text-slate-500">
              <MapPin className="w-10 h-10 mb-2 opacity-50" />
              <span className="font-medium">Google Maps Integration Here</span>
              <span className="text-xs">Lekki Phase 1, Lagos</span>
            </div>
          </div>

        </div>

        <div>
          <form className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">First Name</label>
                <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 outline-none transition-all" placeholder="John" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Last Name</label>
                <input type="text" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 outline-none transition-all" placeholder="Doe" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
              <input type="email" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 outline-none transition-all" placeholder="john@example.com" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
              <textarea rows={5} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
            </div>
            <Button className="w-full py-4 text-lg">Send Message</Button>
          </form>
        </div>

      </div>
    </div>
  </motion.div>
);
