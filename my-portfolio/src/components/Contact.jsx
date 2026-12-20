import { useState } from "react";
import { profile } from "../data/profile.js";
import useReveal from "../hooks/useReveal.js";
import useSpotlight from "../hooks/useSpotlight.js";
import { Icon } from "./Icons.jsx";

export default function Contact({ onCopyEmail }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [ref, visible] = useReveal();
  const handleMove = useSpotlight();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const subject = encodeURIComponent(`Hello from ${name.trim() || "your portfolio"}`);
    const body = encodeURIComponent(
      `${message.trim()}${email.trim() ? `\n\nReply to: ${email.trim()}` : ""}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  };

  const copy = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" ref={ref} className={`reveal ${visible ? "in" : ""}`}>
      <div className="section-head">
        <h2>
          <span className="section-index mono">05</span>
          Get in Touch
        </h2>
        <span className="section-sub muted small">Let&apos;s build something</span>
      </div>

      <div className="contact-wrap spotlight" onMouseMove={handleMove}>
        <div className="contact-intro">
          <h3>Have an idea, role, or collaboration in mind?</h3>
          <p className="muted">
            I&apos;m always happy to chat about full-stack engineering, AI tools, or interesting
            product problems. Drop a note and it&apos;ll open right in your email app.
          </p>
          <div className="contact-quick">
            <button type="button" className={`copy-pill ${copied ? "copied" : ""}`} onClick={copy}>
              <Icon name={copied ? "check" : "copy"} size={14} />
              <span>{copied ? "Copied!" : profile.email}</span>
            </button>
          </div>
        </div>

        <form className="contact" onSubmit={handleSubmit}>
          <div className="contact-row">
            <label>
              <span>Your name</span>
              <input
                type="text"
                placeholder="Alex Rivera"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <label>
              <span>Your email</span>
              <input
                type="email"
                placeholder="alex@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          </div>
          <label>
            <span>Message</span>
            <textarea
              rows="4"
              placeholder="Tell me a bit about what you're working on..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </label>
          <div className="contact-submit-row">
            <button type="submit" className="btn" disabled={!message.trim()}>
              <Icon name="send" size={15} />
              <span>Send message</span>
            </button>
            {sent && (
              <span className="sent-note small">
                <Icon name="check" size={14} /> Email draft opened!
              </span>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
