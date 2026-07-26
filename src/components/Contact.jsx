import { useState } from 'react';

const mapSrc =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d96619.53243253987!2d-74.10170770273437!3d40.82004710000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c2f6657fa896f5%3A0xa785a9c0ac09561a!2sThe%20City%20College%20of%20New%20York!5e0!3m2!1sen!2sus!4v1782316711118!5m2!1sen!2sus';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="mx-auto max-w-5xl px-5 pt-6">
      <h1 className="mb-4 text-2xl font-bold">Contact Us</h1>

      <iframe
        src={mapSrc}
        width="600"
        height="450"
        className="w-full max-w-[600px] border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        title="Joe's Grill location map"
      />

      <form className="mt-5 max-w-[420px]" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={form.name}
          onChange={(event) => updateField('name', event.target.value)}
          className="my-1 w-full rounded border border-neutral-300 p-2.5"
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(event) => updateField('email', event.target.value)}
          className="my-1 w-full rounded border border-neutral-300 p-2.5"
        />
        <textarea
          placeholder="Message"
          value={form.message}
          onChange={(event) => updateField('message', event.target.value)}
          className="my-1 min-h-[120px] w-full resize-y rounded border border-neutral-300 p-2.5"
        />
        <button
          type="submit"
          className="m-0 mt-2 rounded bg-neutral-950 px-4 py-2.5 text-white hover:bg-neutral-800"
        >
          Send
        </button>
        {submitted && <p className="mt-3 text-neutral-700">Thanks for your message.</p>}
      </form>
    </main>
  );
}
