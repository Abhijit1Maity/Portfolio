import React from 'react';
import './ContactSection.css';

const ContactSection = () => (
  <section className="contact-section" id="contact">
    <h2>Contact</h2>
    <form className="contact-form" onSubmit={e => e.preventDefault()}>
      <input type="text" placeholder="Your Name" required />
      <input type="email" placeholder="Your Email" required />
      <textarea placeholder="Your Message" required />
      <button type="submit">Send Message</button>
    </form>
  </section>
);

export default ContactSection;
