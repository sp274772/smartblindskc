import { Hero } from './Hero';
import { About } from './About';
import { Products } from './Products';
import { Process } from './Process';
import { Contact } from './Contact';
import { SmartIntegration } from './SmartIntegration';
import { GalleryPreview } from './GalleryPreview';
import { Testimonials } from './Testimonials';

export function Home() {
  return (
    <main>
      <Hero />
      <Products />
      <About />
      <SmartIntegration />
      <Process />
      <GalleryPreview />
      <Testimonials />
      <Contact />
    </main>
  );
}
