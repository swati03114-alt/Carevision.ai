import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null

  const onChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const validate = () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return false;
    const emailOk = /[^@\s]+@[^@\s]+\.[^@\s]+/.test(form.email);
    return emailOk;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);
    if (!validate()) {
      setStatus('error');
      return;
    }
    setSubmitting(true);
    try {
      const endpoint = import.meta.env?.VITE_CONTACT_ENDPOINT;
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Failed to send');
      } else {
        // Fallback: simulate a send
        await new Promise((r) => setTimeout(r, 600));
      }
      setStatus('success');
      setForm({ name: '', phone: '', email: '', message: '' });
    } catch (err) {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Get In Touch</h2>
        </div>
        <div className="md:flex md:items-start md:justify-between">
          <div className="md:w-1/2 mb-8 md:mb-0">
            {/* Contact Form */}
            <form className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4" onSubmit={onSubmit}>
              <div className="mb-4">
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="name"
                  type="text"
                  placeholder="Your Name"
                  value={form.name}
                  onChange={onChange}
                />
              </div>
              <div className="mb-4">
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="phone"
                  type="text"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={onChange}
                />
              </div>
              <div className="mb-4">
                <input
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="email"
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={onChange}
                />
              </div>
              <div className="mb-6">
                <textarea
                  className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                  id="message"
                  placeholder="Message"
                  rows="4"
                  value={form.message}
                  onChange={onChange}
                ></textarea>
              </div>
              {status === 'success' && (
                <p className="text-green-600 mb-4">Message sent successfully. We will get back to you soon.</p>
              )}
              {status === 'error' && (
                <p className="text-red-600 mb-4">Please check your details and try again.</p>
              )}
              <div className="flex items-center justify-between">
                <button
                  className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full focus:outline-none focus:shadow-outline ${submitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  type="submit"
                  disabled={submitting}
                >
                  {submitting ? 'Sending...' : 'Send'}
                </button>
              </div>
            </form>
          </div>
          <div className="md:w-1/2">
            {/* Map Container */}
            <div className="map_container">
              <div className="map">
                <iframe
                  title="googleMap"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.0608437105277!2d-74.00821698459746!3d40.74205427932627!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b61038d5%3A0xd8422437ac2ab75a!2sHTML.design!5e0!3m2!1sen!2sus!4v1620854580644!5m2!1sen!2sus"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;