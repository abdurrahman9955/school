'use client'
import React, { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MapPin, Phone, Mail, Facebook, Twitter,
Instagram, ChevronRight, User, Building, LucideIcon,HomeIcon,
UsersIcon,ListCheckIcon,Globe} from 'lucide-react';
import { HomePage } from '../components/HomePage';
import { AboutPage } from '../components/AboutPage';
import { AcademicsPage } from '../components/AcademicsPage';
import { AdmissionsPage } from '../components/AdmissionPage';
import { PortalPage } from '../components/PortalPage';
import { NewsPage } from '../components/NewsPage';
import { GalleryPage } from '../components/GalleryPage';
import { TestimonialsPage } from '../components/TestimonialsPage';
import { FAQPage } from '../components/FAQPage';
import { ContactPage } from '../components/ContactPage';
import { Button } from '../components/Button';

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

type TabId =
  | 'home'
  | 'about'
  | 'academics'
  | 'admissions'
  | 'news'
  | 'gallery'
  | 'testimonials'
  | 'faqs'
  | 'credibility'
  | 'contact';


type NavItem = {
  id: TabId;
  icon: LucideIcon;
  label: string;
  href: string;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [route, setRoute] = useState<TabId>('home');
  const [activeTab, setActiveTab] = useState<TabId>('home');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route,  activeTab]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  
  const navItems: NavItem[] = [
    { id: 'home', icon: HomeIcon, label: 'Home', href: '#' },
    { id: 'about', icon:  UsersIcon, label: 'About', href: '#about' },
    { id: 'academics', icon: Globe, label: 'Academics', href: '#academics' },
    { id: 'admissions', icon: ListCheckIcon, label: 'Admissions', href: '#admissions' },
    { id: 'contact', icon: Mail, label: 'Contact', href: '#contact' },
  ];


  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white selection:bg-amber-200 selection:text-slate-900">
      
      {/* Navbar */}
      <header className={`fixed w-full top-0 z-50 transition-all duration-300 
        ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/95 backdrop-blur-sm py-2'}`}>
        <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href="#home">
            <div className="flex items-center cursor-pointer" >
              <Building className="w-10 h-10 text-blue-900 mr-3" />
              <div>
                <h1 className="font-serif font-bold text-xl md:text-2xl text-slate-900 leading-none">Greenfield</h1>
                <span className="text-[10px] md:text-xs text-slate-500 font-semibold tracking-widest uppercase"> International Academy</span>
              </div>
            </div></a>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center space-x-6">
              {NAV_LINKS.map((link) => (
                link.isButton ? (
                  <Button key={link.id} variant="primary" className="!py-2 !px-4 text-sm ml-4">
                    <a href={`#${link.id}`} className="flex items-center">
                      <User className="w-4 h-4 mr-2" /> {link.label}
                    </a>
                  </Button>
                ) : (
                  <button
                    key={link.id}
                    className={`text-sm font-semibold transition-colors hover:text-amber-500 
                    ${currentPage === link.id ? 'text-amber-500' : 'text-slate-700'}`}
                        >
                   <a href={`#${link.id}`}> {link.label}</a>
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
        <AnimatePresence  mode="wait">
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
              onClick={() => { setTimeout(() => setIsMobileMenuOpen(!isMobileMenuOpen), 1500);}}
            >
              <div className="px-4 py-6 space-y-4 flex flex-col">
                {NAV_LINKS.map((link) => (
                  <a href={link.isButton ? `#${link.id}` : `#${link.id === 'home' ? 'home' 
                  : link.id === 'news' ? 'news' : link.id}`}>
                  <button  key={link.id}
                      className={`text-left font-semibold py-2 text-lg ${
                      link.isButton ? 'bg-blue-900 text-white px-4 rounded-lg mt-4 text-center' : 
                      (currentPage === link.id ? 'text-amber-500' : 'text-slate-700')
                    }`}
                  >
                    {link.label}
                  </button></a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content Area */}
      <main>
        <AnimatePresence mode="wait">
          <React.Fragment>
          
             <section id='home'> <HomePage /></section>
             <section id='about'> <AboutPage /></section>
             <section id='academics'> <AcademicsPage /></section>
             <section id='admissions'> <AdmissionsPage /></section>
             <section id='portal'> <PortalPage /></section>
             <section id='news'> <NewsPage /></section>
             <section id='gallery'> <GalleryPage /></section>
             <section id='testimonials'> <TestimonialsPage /></section>
             <section id='faq'> <FAQPage /></section>
             <section id='contact'> <ContactPage /></section>

          </React.Fragment>
        </AnimatePresence>
      </main>

      <section className="py-20 bg-blue-900 px-4 md:px-12 text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10">
        {/* Subtle background pattern could go here */}
      </div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">Ready to Shape Your Child's Future?</h2>
        <p className="text-blue-100 text-lg mb-10">Admissions are currently open for the 2026/2027 academic session. Secure a place
         for your child today.</p>
        <a href="#admissions">
          <Button variant="secondary" className="text-lg px-8 py-2">
            Start Admission Process
          </Button>
        </a>
      </div>
    </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-16 pb-24 border-t-[8px] border-amber-500">
        <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">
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
                        <a href={id === 'home' ? '#home' : id === 'news events' ? '#news' : `#${id}`}>
                      <button className="hover:text-amber-400 transition-colors flex items-center text-sm">
                        <ChevronRight className="w-4 h-4 mr-2" /> {link}
                      </button></a>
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
                      <a href={link === 'Contact Us' ? '#contact' : link === 'FAQs' ? '#faqs' : link === 'Student Portal' ? '#portal' : link === 'Careers' ? '#careers' : '#privacy'}>
                        <button className="hover:text-amber-400 transition-colors flex items-center text-sm">
                          <ChevronRight className="w-4 h-4 mr-2" /> {link}
                        </button>
                      </a>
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
            <p>&copy; {new Date().getFullYear()} Greenfield Academy. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Designed for Educational Excellence in Lagos.</p>
          </div>
        </div>
      </footer>


      <div className="fixed bottom-0 left-0 right-0 bg-neutral-50 backdrop-blur-xl border-t-4 px-6 py-3 flex  
        justify-between items-center rounded-t-2xl border-blue-900 md:hidden z-50">
        {navItems.map((item) => (  <button   key={item.id} onClick={() => { setActiveTab(item.id);  }}
        className={`flex flex-col items-center gap-1 ${ activeTab === item.id ? 'text-amber-600' : 'text-blue-950' }`} >
        <a href={item.href} className="flex flex-col items-center gap-1"> <item.icon size={22} />
        <span className="text-[10px] font-bold uppercase tracking-wider"> {item.label} </span> </a> </button> ))}
      </div>

    </div>
  );
}