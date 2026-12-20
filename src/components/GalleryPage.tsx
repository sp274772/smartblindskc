import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { galleryPhotos } from '../data/gallery';

const src = (image: string) => `/gallery/${image}`;

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;

  const close = () => setOpenIndex(null);
  const step = (by: number) =>
    setOpenIndex(i => (i === null ? i : (i + by + galleryPhotos.length) % galleryPhotos.length));

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const openPhoto = isOpen ? galleryPhotos[openIndex] : null;
  const controlClass = 'absolute z-10 p-3 rounded-full bg-black/50 text-white hover:bg-stone-600 transition-colors';

  return (
    <section id="gallery" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-stone-500 uppercase mb-4">Our Work</p>
            <h2 className="text-4xl md:text-5xl font-light text-stone-900 tracking-tight">Gallery</h2>
          </div>
          <p className="text-stone-500 max-w-md mt-4 md:mt-0">
            Real windows in real homes. Every photo here is a finished SmartBlindsKC installation.
          </p>
        </motion.div>

        <div className="columns-2 lg:columns-3 gap-3 sm:gap-6">
          {galleryPhotos.map((photo, index) => (
            <button
              key={photo.image}
              type="button"
              onClick={() => setOpenIndex(index)}
              aria-label={`Enlarge photo: ${photo.title}, ${photo.product}`}
              className="group block w-full mb-5 sm:mb-8 break-inside-avoid text-left"
            >
              <span className="block overflow-hidden rounded-2xl sm:rounded-3xl shadow-md group-hover:shadow-xl transition-shadow duration-500">
                <img
                  src={src(photo.image)}
                  alt=""
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  className="w-full h-auto transition-transform duration-700 group-hover:scale-105"
                />
              </span>
              <span className="block mt-3 text-sm sm:text-base font-medium text-stone-900 leading-tight">{photo.title}</span>
              <span className="block mt-0.5 text-xs sm:text-sm text-stone-500">{photo.product}</span>
            </button>
          ))}
        </div>

        <div className="text-center mt-8">
          <a href="#contact" className="inline-block bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-colors">
            Get this look in your home
          </a>
        </div>
      </div>

      {openPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={openPhoto.title}
          onClick={close}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-stone-950/95 p-4"
        >
          <button type="button" autoFocus onClick={close} aria-label="Close photo" className={`${controlClass} top-4 right-4`}>
            <X size={24} />
          </button>
          <button type="button" onClick={e => { e.stopPropagation(); step(-1); }} aria-label="Previous photo" className={`${controlClass} left-4 top-1/2 -translate-y-1/2`}>
            <ChevronLeft size={24} />
          </button>
          <button type="button" onClick={e => { e.stopPropagation(); step(1); }} aria-label="Next photo" className={`${controlClass} right-4 top-1/2 -translate-y-1/2`}>
            <ChevronRight size={24} />
          </button>
          <img
            src={src(openPhoto.image)}
            alt={`${openPhoto.product}, ${openPhoto.title.toLowerCase()}`}
            onClick={e => e.stopPropagation()}
            className="max-w-full max-h-[80vh] object-contain rounded-2xl"
          />
          <p className="mt-4 text-center text-white">
            <span className="font-medium">{openPhoto.title}</span>
            <span className="text-white/70"> · {openPhoto.product}</span>
          </p>
        </div>
      )}
    </section>
  );
}
