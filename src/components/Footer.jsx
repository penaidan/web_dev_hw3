export default function Footer({ showSocial = false }) {
  return (
    <footer className="mt-10 bg-neutral-950 p-4 text-center text-white max-sm:mt-8">
      <p>Open: 9AM - 10PM</p>
      {showSocial && <p>Follow us: Facebook | Instagram</p>}
    </footer>
  );
}
