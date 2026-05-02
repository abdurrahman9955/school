import React, { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, MapPin, Phone, Mail, Facebook, Twitter, Instagram,
  BookOpen, Users, Trophy, GraduationCap, ChevronDown, ChevronRight,
  CheckCircle, Lock, User, Calendar, Image as ImageIcon, ArrowRight,
  Quote, FileText, Download, Building
} from 'lucide-react';

// --- MOCK DATA ---

const SCHOOL_INFO = {
  name: "Greenfield International Academy",
  tagline: "Raising Future Leaders with Excellence and Integrity",
  address: "12 Admiralty Way, Lekki Phase 1, Lagos, Nigeria",
  phone: "+234 812 456 7890",
  email: "info@greenfieldacademy.edu.ng",
};

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'academics', label: 'Academics' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'news', label: 'News & Events' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'faq', label: 'FAQs' },
  { id: 'contact', label: 'Contact' },
  { id: 'portal', label: 'Student Portal', isButton: true },
];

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

const NEWS_POSTS = [
  {
    id: 1,
    title: "Greenfield Students Excel in National Math Olympiad",
    date: "May 12, 2026",
    excerpt: "Three of our secondary students have secured top positions in the recent National Mathematics Olympiad held in Abuja.",
    category: "Academic Achievement"
  },
  {
    id: 2,
    title: "Upcoming Inter-House Sports Competition",
    date: "April 28, 2026",
    excerpt: "Join us for our annual Inter-House Sports competition. It promises to be a day of thrilling athletic displays and school spirit.",
    category: "Events"
  },
  {
    id: 3,
    title: "New State-of-the-Art STEM Lab Commissioned",
    date: "April 15, 2026",
    excerpt: "We are proud to announce the opening of our newly upgraded STEM laboratory, equipped with robotics kits and 3D printers.",
    category: "Campus News"
  }
];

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

// --- UTILITY COMPONENTS ---

const SEOHead = ({ title, description }: { title: string, description: string }) => {
  useEffect(() => {
    document.title = `${title} | ${SCHOOL_INFO.name}`;
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', description);
  }, [title, description]);
  return null;
};

const SectionHeading = ({ title, subtitle, centered = false }: { title: string, subtitle?: string, centered?: boolean }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className="text-3xl md:text-4xl font-serif font-bold text-slate-900 mb-4">{title}</h2>
    {subtitle && <p className="text-lg text-slate-600 max-w-2xl mx-auto">{subtitle}</p>}
    <div className={`w-20 h-1 bg-amber-500 mt-6 ${centered ? 'mx-auto' : ''}`}></div>
  </div>
);

const Button = ({ children, variant = 'primary', className = '', onClick }: any) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:-translate-y-0.5";
  const variants = {
    primary: "bg-blue-900 text-white hover:bg-blue-800 shadow-lg hover:shadow-blue-900/30",
    secondary: "bg-amber-500 text-slate-900 hover:bg-amber-400 shadow-lg hover:shadow-amber-500/30",
    outline: "border-2 border-blue-900 text-blue-900 hover:bg-blue-50",
  };
  return (
    <button onClick={onClick} className={`${baseStyle} ${variants[variant as keyof typeof variants]} ${className}`}>
      {children}
    </button>
  );
};

const ImagePlaceholder = ({ text, className = "" }: { text: string, className?: string }) => (
  <div className={`bg-slate-200 border-2 border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-500 ${className}`}>
    <ImageIcon className="w-12 h-12 mb-2 opacity-50" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

// --- PAGE COMPONENTS ---

const HomePage = ({ navigate }: { navigate: (page: string) => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    <SEOHead title="Home" description="Raising Future Leaders with Excellence and Integrity in Lekki, Lagos." />
    
    {/* Hero Section */}
    <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center bg-slate-900 overflow-hidden">
      <div className="absolute inset-0 opacity-40">
        <ImagePlaceholder text="Hero Background Image (Campus/Students)" className="w-full h-full object-cover" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-slate-900/70" />
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.span 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="inline-block py-1 px-3 rounded-full bg-amber-500/20 text-amber-400 font-semibold text-sm mb-6 border border-amber-500/30"
        >
          Welcome to {SCHOOL_INFO.name}
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight"
        >
          Raising Future Leaders with <span className="text-amber-400">Excellence</span> & Integrity
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="text-lg md:text-xl text-slate-300 mb-10 max-w-3xl mx-auto"
        >
          A premium educational environment in Lekki, Lagos, dedicated to nurturing brilliant minds, strong character, and global perspectives from Nursery to Secondary levels.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button variant="secondary" onClick={() => navigate('admissions')} className="w-full sm:w-auto">
            Apply Now <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button variant="outline" className="w-full sm:w-auto !text-white !border-white hover:!bg-white/10" onClick={() => navigate('about')}>
            Discover Our School
          </Button>
        </motion.div>
      </div>
    </section>

    {/* Quick Stats / Highlights */}
    <section className="py-12 bg-blue-900 relative z-20 -mt-8 mx-4 md:mx-12 lg:mx-24 rounded-2xl shadow-2xl flex flex-wrap justify-around text-center border border-blue-800">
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
    <section className="py-24 bg-slate-50 px-4 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          centered 
          title="Our Academic Offerings" 
          subtitle="Comprehensive education tailored to every stage of your child's development." 
        />
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Nursery School", age: "Ages 2 - 5", desc: "A nurturing environment fostering curiosity and foundational skills through play-based learning.", color: "bg-emerald-500" },
            { title: "Primary School", age: "Ages 5 - 11", desc: "Building strong academic fundamentals, critical thinking, and character development.", color: "bg-blue-600" },
            { title: "Secondary School", age: "Ages 11 - 17", desc: "Rigorous academic preparation for national and international examinations and future leadership.", color: "bg-indigo-700" }
          ].map((section, idx) => (
            <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group">
              <div className="h-48 relative">
                <ImagePlaceholder text={`${section.title} Image`} className="w-full h-full" />
                <div className={`absolute top-4 right-4 ${section.color} text-white text-xs font-bold px-3 py-1 rounded-full`}>
                  {section.age}
                </div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-serif font-bold text-slate-900 mb-3">{section.title}</h3>
                <p className="text-slate-600 mb-6 line-clamp-3">{section.desc}</p>
                <button onClick={() => navigate('academics')} className="text-blue-900 font-semibold flex items-center group-hover:text-amber-500 transition-colors">
                  Learn more <ChevronRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section className="py-24 bg-white px-4 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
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
            <Button onClick={() => navigate('about')}>Read Our Story</Button>
          </div>
        </div>
        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
          <ImagePlaceholder text="Campus Facility" className="h-64 rounded-xl rounded-tl-[3rem]" />
          <ImagePlaceholder text="Students in Lab" className="h-64 rounded-xl rounded-br-[3rem] mt-8" />
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section className="py-20 bg-blue-900 px-4 md:px-12 text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
        {/* Subtle background pattern could go here */}
      </div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">Ready to Shape Your Child's Future?</h2>
        <p className="text-blue-100 text-lg mb-10">Admissions are currently open for the 2026/2027 academic session. Secure a place for your child today.</p>
        <Button variant="secondary" onClick={() => navigate('admissions')} className="text-lg px-8 py-4">
          Start Admission Process
        </Button>
      </div>
    </section>
  </motion.div>
);

const AboutPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-24 pb-16">
    <SEOHead title="About Us" description="Learn about the mission, vision, and core values of Greenfield International Academy." />
    
    <div className="bg-slate-900 text-white py-20 px-4 text-center">
      <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">About Greenfield</h1>
      <p className="text-lg text-slate-300 max-w-2xl mx-auto">A legacy of excellence, shaping the minds of tomorrow's leaders since our inception.</p>
    </div>

    <div className="max-w-7xl mx-auto px-4 md:px-12 py-16">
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
        <ImagePlaceholder text="Historical School Image" className="h-96 rounded-2xl shadow-xl" />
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

      <div className="bg-blue-50 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center">
        <ImagePlaceholder text="Principal's Portrait" className="w-64 h-64 md:w-80 md:h-80 rounded-full object-cover flex-shrink-0 border-4 border-white shadow-xl" />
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

const AcademicsPage = () => {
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
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-24 pb-16">
      <SEOHead title="Academics" description="Explore the curriculum and academic structure for Nursery, Primary, and Secondary levels at Greenfield." />
      
      <div className="max-w-7xl mx-auto px-4 md:px-12 py-16">
        <SectionHeading centered title="Academic Excellence" subtitle="Discover our tailored learning approaches for every stage of development." />

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-8 py-4 rounded-xl font-bold text-lg transition-all duration-300 ${
                activeTab === tab.id 
                  ? 'bg-blue-900 text-white shadow-lg scale-105' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
              <ImagePlaceholder text={`${activeContent.title} Classroom`} className="h-64 rounded-2xl w-full" />
              <div className="grid grid-cols-2 gap-4">
                <ImagePlaceholder text="Student Activity" className="h-40 rounded-2xl" />
                <ImagePlaceholder text="Facility" className="h-40 rounded-2xl" />
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

const AdmissionsPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-24 pb-16 bg-slate-50 min-h-screen">
    <SEOHead title="Admissions" description="Learn about the admissions process at Greenfield International Academy." />
    
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-16">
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

const PortalPage = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentId, setStudentId] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (studentId && password) setIsLoggedIn(true);
  };

  if (isLoggedIn) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-24 pb-16 min-h-screen bg-slate-50">
        <SEOHead title="Student Portal Dashboard" description="Greenfield Student Portal" />
        <div className="max-w-7xl mx-auto px-4 md:px-12 py-8">
          <div className="flex justify-between items-center mb-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Welcome back, Oluwaseun</h1>
              <p className="text-slate-500">Class: SS2 Science | ID: {studentId || 'GF-2024-089'}</p>
            </div>
            <Button variant="outline" onClick={() => setIsLoggedIn(false)} className="text-sm px-4 py-2">Logout</Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold text-slate-900 mb-6 border-b pb-4">Recent Announcements</h2>
                <div className="space-y-4">
                  {[
                    { title: "End of Term Examinations Schedule", date: "May 10, 2026", urgent: true },
                    { title: "New Library Operating Hours", date: "May 1, 2026", urgent: false },
                    { title: "Dress Code Reminder", date: "April 28, 2026", urgent: false }
                  ].map((ann, idx) => (
                    <div key={idx} className="flex items-start p-4 bg-slate-50 rounded-xl">
                      <div className={`w-2 h-2 mt-2 rounded-full mr-4 ${ann.urgent ? 'bg-red-500' : 'bg-blue-500'}`}></div>
                      <div>
                        <h4 className="font-semibold text-slate-800">{ann.title}</h4>
                        <span className="text-xs text-slate-500 flex items-center mt-1"><Calendar className="w-3 h-3 mr-1" /> {ann.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h2 className="text-xl font-bold text-slate-900 mb-6 border-b pb-4">Academic Overview (Term 2)</h2>
                <ImagePlaceholder text="Mock Results Chart/Table" className="h-64 w-full rounded-xl" />
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-blue-900 text-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-lg font-bold mb-4">Quick Actions</h2>
                <div className="space-y-2">
                  {['Download Report Card', 'View Timetable', 'Submit Assignment', 'Pay Fees'].map((action, idx) => (
                    <button key={idx} className="w-full text-left bg-white/10 hover:bg-white/20 px-4 py-3 rounded-lg transition-colors text-sm font-medium">
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="pt-32 pb-24 min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <SEOHead title="Student Portal Login" description="Secure login to the Greenfield Student Portal." />
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="bg-blue-900 p-8 text-center text-white">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-8 h-8 text-amber-400" />
          </div>
          <h2 className="text-2xl font-serif font-bold">Student Portal</h2>
          <p className="text-blue-200 text-sm mt-2">Sign in to access your dashboard</p>
        </div>
        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Student ID</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="text"
                  required
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  className="pl-10 w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all outline-none"
                  placeholder="e.g. GF-2024-001"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-900 focus:border-blue-900 transition-all outline-none"
                  placeholder="••••••••"
                />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center text-sm text-slate-600">
                <input type="checkbox" className="mr-2 rounded text-blue-900 focus:ring-blue-900" /> Remember me
              </label>
              <a href="#" className="text-sm text-blue-900 font-semibold hover:underline">Forgot Password?</a>
            </div>
            <Button className="w-full py-4 text-lg" type="submit">Sign In</Button>
            <p className="text-xs text-center text-slate-500 mt-4">
              *This is a mock portal for demonstration purposes. Enter any ID/Password.
            </p>
          </form>
        </div>
      </div>
    </motion.div>
  );
};

const NewsPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-24 pb-16">
    <SEOHead title="News & Events" description="Latest updates, news, and events from Greenfield International Academy." />
    
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-16">
      <SectionHeading title="News & Events" subtitle="Stay updated with the latest happenings in our vibrant school community." />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {NEWS_POSTS.map((post) => (
          <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100 hover:shadow-xl transition-all group flex flex-col">
            <div className="h-48 overflow-hidden">
              <ImagePlaceholder text="News Article Image" className="w-full h-full transform group-hover:scale-105 transition-transform duration-500" />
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

const GalleryPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-24 pb-16 bg-slate-50">
    <SEOHead title="Gallery" description="Explore the visual journey of students at Greenfield International Academy." />
    
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-16">
      <SectionHeading centered title="Campus Life in Pictures" subtitle="A glimpse into the vibrant and engaging environment at Greenfield." />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
        {[...Array(12)].map((_, idx) => (
          <div key={idx} className={`relative overflow-hidden rounded-xl group ${idx === 0 || idx === 5 ? 'col-span-2 row-span-2' : ''}`}>
            <ImagePlaceholder 
              text={`Gallery Img ${idx + 1}`} 
              className={`w-full ${idx === 0 || idx === 5 ? 'h-full min-h-[300px]' : 'h-48'} transform group-hover:scale-110 transition-transform duration-700`} 
            />
            <div className="absolute inset-0 bg-blue-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <ImageIcon className="w-8 h-8 text-white" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

const TestimonialsPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-24 pb-16">
    <SEOHead title="Testimonials" description="What parents and students say about Greenfield International Academy." />
    
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-16">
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

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-24 pb-16 bg-slate-50 min-h-screen">
      <SEOHead title="FAQs" description="Frequently asked questions about admissions, fees, and curriculum at Greenfield." />
      
      <div className="max-w-4xl mx-auto px-4 md:px-12 py-16">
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
          <Button variant="outline">Contact Support</Button>
        </div>
      </div>
    </motion.div>
  );
};

const ContactPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pt-24 pb-16">
    <SEOHead title="Contact Us" description="Get in touch with Greenfield International Academy." />
    
    <div className="max-w-7xl mx-auto px-4 md:px-12 py-16">
      <SectionHeading centered title="Get In Touch" subtitle="We'd love to hear from you. Reach out to us for any inquiries." />

      <div className="grid lg:grid-cols-2 gap-16 mt-12">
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

          <div className="h-64 rounded-3xl overflow-hidden shadow-md border border-slate-100">
            {/* Map Placeholder */}
            <div className="w-full h-full bg-slate-200 flex flex-col items-center justify-center text-slate-500">
              <MapPin className="w-10 h-10 mb-2 opacity-50" />
              <span className="font-medium">Google Maps Integration Here</span>
              <span className="text-xs">Lekki Phase 1, Lagos</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

// --- MAIN LAYOUT COMPONENT ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigate = (page: string) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <HomePage navigate={navigate} />;
      case 'about': return <AboutPage />;
      case 'academics': return <AcademicsPage />;
      case 'admissions': return <AdmissionsPage />;
      case 'portal': return <PortalPage />;
      case 'news': return <NewsPage />;
      case 'gallery': return <GalleryPage />;
      case 'testimonials': return <TestimonialsPage />;
      case 'faq': return <FAQPage />;
      case 'contact': return <ContactPage />;
      default: return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white selection:bg-amber-200 selection:text-slate-900">
      
      {/* Navbar */}
      <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center cursor-pointer" onClick={() => navigate('home')}>
              <Building className="w-10 h-10 text-blue-900 mr-3" />
              <div>
                <h1 className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-none">Greenfield</h1>
                <span className="text-[10px] md:text-xs text-slate-500 font-semibold tracking-widest uppercase">Academy</span>
              </div>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-6">
              {NAV_LINKS.map((link) => (
                link.isButton ? (
                  <Button key={link.id} variant="primary" className="!py-2 !px-4 text-sm ml-4" onClick={() => navigate(link.id)}>
                    <User className="w-4 h-4 mr-2" /> {link.label}
                  </Button>
                ) : (
                  <button
                    key={link.id}
                    onClick={() => navigate(link.id)}
                    className={`text-sm font-semibold transition-colors hover:text-amber-500 ${currentPage === link.id ? 'text-amber-500' : 'text-slate-700'}`}
                  >
                    {link.label}
                  </button>
                )
              ))}
            </nav>

            {/* Mobile Menu Toggle */}
            <button className="lg:hidden p-2 text-slate-600" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4 flex flex-col">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => navigate(link.id)}
                    className={`text-left font-semibold py-2 text-lg ${
                      link.isButton ? 'bg-blue-900 text-white px-4 rounded-lg mt-4 text-center' : 
                      (currentPage === link.id ? 'text-amber-500' : 'text-slate-700')
                    }`}
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Area */}
      <main>
        <AnimatePresence mode="wait">
          <React.Fragment key={currentPage}>
            {renderPage()}
          </React.Fragment>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16 border-t-[8px] border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Brand Col */}
            <div>
              <div className="flex items-center mb-6">
                <Building className="w-8 h-8 text-amber-400 mr-3" />
                <div>
                  <h2 className="font-serif font-bold text-xl text-white leading-none">Greenfield</h2>
                  <span className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase">Academy</span>
                </div>
              </div>
              <p className="text-sm mb-6 leading-relaxed">
                {SCHOOL_INFO.tagline}. We are committed to providing a holistic education that prepares children for the global stage.
              </p>
              <div className="flex space-x-4">
                {[Facebook, Twitter, Instagram].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-500 hover:text-slate-900 transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Quick Links</h3>
              <ul className="space-y-3">
                {['Home', 'About Us', 'Admissions', 'Academics', 'News & Events'].map((link, idx) => {
                  const id = link.toLowerCase().replace(' & ', '').replace(' us', '');
                  return (
                    <li key={idx}>
                      <button onClick={() => navigate(id === 'home' ? 'home' : (id === 'news events' ? 'news' : id))} className="hover:text-amber-400 transition-colors flex items-center text-sm">
                        <ChevronRight className="w-4 h-4 mr-2" /> {link}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Support</h3>
              <ul className="space-y-3">
                {['Contact Us', 'FAQs', 'Student Portal', 'Careers', 'Privacy Policy'].map((link, idx) => {
                   const id = link.toLowerCase().replace(' ', '');
                   return (
                    <li key={idx}>
                      <button onClick={() => navigate(id === 'contactus' ? 'contact' : (id === 'studentportal' ? 'portal' : id))} className="hover:text-amber-400 transition-colors flex items-center text-sm">
                        <ChevronRight className="w-4 h-4 mr-2" /> {link}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>

            {/* Contact Col */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6">Contact Us</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start">
                  <MapPin className="w-5 h-5 text-amber-500 mr-3 shrink-0" />
                  <span>{SCHOOL_INFO.address}</span>
                </li>
                <li className="flex items-center">
                  <Phone className="w-5 h-5 text-amber-500 mr-3 shrink-0" />
                  <span>{SCHOOL_INFO.phone}</span>
                </li>
                <li className="flex items-center">
                  <Mail className="w-5 h-5 text-amber-500 mr-3 shrink-0" />
                  <span>{SCHOOL_INFO.email}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; {new Date().getFullYear()} {SCHOOL_INFO.name}. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Designed for Educational Excellence in Lagos.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}