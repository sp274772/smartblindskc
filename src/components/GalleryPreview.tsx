import { Link } from 'react-router-dom';
import { galleryPhotos, photoUrl } from '../data/gallery';

export function GalleryPreview() {
  return (
    <section id="gallery" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-bold tracking-[0.2em] text-stone-500 uppercase mb-4">Our Work</p>
        <h2 className="text-4xl md:text-5xl font-light text-stone-900 tracking-tight mb-12">Real Windows, Real Homes</h2>

        <div className="grid grid-cols-3 gap-3 sm:gap-6">
          {galleryPhotos.slice(0, 3).map(photo => (
            <Link key={photo.image} to="/gallery" className="group block">
              <span className="block aspect-[3/4] overflow-hidden rounded-2xl sm:rounded-3xl shadow-md group-hover:shadow-xl transition-shadow duration-500">
                <img
                  src={photoUrl(photo)}
                  alt={`${photo.product}, ${photo.title.toLowerCase()}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </span>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/gallery" className="inline-block bg-stone-900 text-white px-8 py-4 rounded-full font-medium hover:bg-stone-800 transition-colors">
            View the full gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
