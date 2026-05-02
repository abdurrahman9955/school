import { useEffect } from 'react';


const SCHOOL_INFO = {
  name: "Greenfield International Academy",
  tagline: "Raising Future Leaders with Excellence and Integrity",
  address: "12 Admiralty Way, Lekki Phase 1, Lagos, Nigeria",
  phone: "+234 812 456 7890",
  email: "info@greenfieldacademy.edu.ng",
};


export const SEOHead = ({ title, description }: { title: string, description: string }) => {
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
