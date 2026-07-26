import { useState } from 'react';
import food1 from '../assets/images/food1.jpg';
import food2 from '../assets/images/food2.jpg';
import food3 from '../assets/images/food3.jpg';
import food4 from '../assets/images/food4.jpg';
import food5 from '../assets/images/food5.jpg';
import food6 from '../assets/images/food6.jpg';

const slides = [
  { src: food1, alt: "Grilled meal from Joe's Grill" },
  { src: food2, alt: 'Fresh restaurant dish' },
  { src: food3, alt: 'Prepared entree on a plate' },
  { src: food4, alt: "Joe's Grill menu favorite" },
  { src: food5, alt: 'Fresh comfort food' },
  { src: food6, alt: 'Restaurant food close up' },
];

export default function Gallery() {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((index) => (index + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((index) => (index - 1 + slides.length) % slides.length);
  };

  return (
    <section className="px-5 py-10 text-center max-sm:px-4 max-sm:py-8">
      <h2 className="text-2xl font-bold">Our Food</h2>

      <div className="mt-5 flex justify-center">
        <img
          src={slides[current].src}
          alt={slides[current].alt}
          className="h-auto w-full max-w-[350px] rounded-[10px] shadow-[0_4px_10px_rgba(0,0,0,0.2)]"
        />
      </div>

      <div className="mt-3 flex justify-center gap-3">
        <button
          type="button"
          onClick={prevSlide}
          className="m-0 rounded bg-neutral-950 px-4 py-2.5 text-white hover:bg-neutral-800"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={nextSlide}
          className="m-0 rounded bg-neutral-950 px-4 py-2.5 text-white hover:bg-neutral-800"
        >
          Next
        </button>
      </div>
    </section>
  );
}
