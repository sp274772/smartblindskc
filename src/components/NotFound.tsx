import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <main className="pt-40 pb-32 bg-stone-50 min-h-[70vh]">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <p className="text-sm uppercase tracking-widest text-stone-500 mb-4">Page not found</p>
        <h1 className="text-4xl md:text-5xl font-light text-stone-900 mb-6 tracking-tight">
          This window is <span className="font-medium">closed</span>
        </h1>
        <p className="text-stone-600 text-lg mb-10">
          The page you were looking for has moved or no longer exists.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/#blinds" className="bg-stone-900 text-white px-8 py-3 rounded-full font-medium hover:bg-stone-800 transition-colors">
            Browse our collections
          </Link>
          <Link to="/#contact" className="border border-stone-300 text-stone-800 px-8 py-3 rounded-full font-medium hover:bg-white transition-colors">
            Book a free consultation
          </Link>
        </div>
      </div>
    </main>
  );
}
