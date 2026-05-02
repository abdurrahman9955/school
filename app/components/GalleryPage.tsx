import { motion } from 'framer-motion';
import { SectionHeading } from './SectionHeading';
import { SEOHead } from './SEOHead';
import { ImageIcon } from 'lucide-react';
import Image from 'next/image';

const images = [
  "/image7.png",
  "/image2.png",
  "/image3.png",
  "/image4.png",
  "/image5.png",
  "/image6.png",
  "/image1.png",
  "/image8.png",
  "/image9.png",
  "/image10.png",
];

export const GalleryPage = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    className="pt-12 pb-12 bg-slate-50"
  >
    <SEOHead
      title="Gallery"
      description="Explore the visual journey of students at Greenfield International Academy."
    />

    <div className="max-w-9xl mx-auto px-4 md:px-12 py-12">
      <SectionHeading
        centered
        title="Campus Life in Pictures"
        subtitle="A glimpse into the vibrant and engaging environment at Greenfield."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-8">
        {images.map((img, idx) => (
          <div
            key={idx}
            className={`relative overflow-hidden rounded-xl group
            ${idx === 0 || idx === 5 ? 'col-span-2 row-span-2' : ''}`}
          >
            <Image
              src={img}
              width={500}
              height={500}
              alt={`Gallery Img ${idx + 1}`}
              className={`w-full ${
                idx === 0 || idx === 5
                  ? 'h-full min-h-[300px]'
                  : 'h-48'
              } transform group-hover:scale-110 transition-transform duration-700`}
            />

            <div
              className="absolute inset-0 bg-blue-900/60 opacity-0 group-hover:opacity-100
              transition-opacity duration-300 flex items-center justify-center"
            >
              <ImageIcon className="w-8 h-8 text-white" />
            </div>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

