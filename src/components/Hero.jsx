import heroImage from '../assets/images/hero.jpg';

export default function Hero() {
  return (
    <section
      className="flex min-h-[450px] items-center justify-center bg-cover bg-center px-5 py-10 text-center text-white max-sm:min-h-[320px]"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <h1 className="m-0 text-5xl font-bold [text-shadow:2px_2px_10px_rgba(0,0,0,0.7)] max-sm:text-[34px]">
        Welcome to Joe's Grill
      </h1>
    </section>
  );
}
