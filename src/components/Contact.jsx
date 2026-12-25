
import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

function Contact() {
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const whatsappNumber = "919960977239";

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Send message through EmailJS
  const handleSendEmail = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus("");

    try {
      await emailjs.send(
        "service_kn84xfq",
        "template_wgiw0br",
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message
        },
        "zSXMPCUhkG51EqVO4"
      );

      setStatus("Email sent successfully!");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (error) {
      console.error("Email error:", error);
      setStatus("Unable to send email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Send message through WhatsApp
  const handleSendWhatsApp = () => {
    if (!formRef.current.reportValidity()) return;

    const whatsappMessage = `
Name: ${formData.name}
Email: ${formData.email}
Subject: ${formData.subject}

Message:
${formData.message}
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <div className="contact-heading">
          <p className="section-subtitle">GET IN TOUCH</p>
          <h2>Contact <span>Me</span></h2>
          <p>
            Have a project or job opportunity?
            Feel free to contact me.
          </p>
        </div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Let's Connect</h3>

            <p>
              I'm open to opportunities, collaborations
              and learning new technologies.
            </p>

            <div className="contact-card">
              <h4>Email</h4>
              <p>devansonawane02@gmail.com</p>
            </div>

            <div className="contact-card">
              <h4>GitHub</h4>
              <a href="https://github.com/devan021203"
                 target="_blank" rel="noopener noreferrer">
                github.com/devan021203
              </a>
            </div>

            <div className="contact-card">
              <h4>LinkedIn</h4>
              <a href="https://www.linkedin.com/in/devan-sonawane-ab555a375"
                 target="_blank" rel="noopener noreferrer">
                Visit My LinkedIn
              </a>
            </div>
          </div>

          <form
            ref={formRef}
            className="contact-form"
            onSubmit={handleSendEmail}
          >
            <h3>Send Me a Message</h3>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              rows="6"
              value={formData.message}
              onChange={handleChange}
              required
            />

            <div className="contact-buttons">

              <button
                type="submit"
                className="email-btn"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send via Email ✉"}
              </button>

              <button
                type="button"
                className="whatsapp-btn"
                onClick={handleSendWhatsApp}
              >
                Send via WhatsApp ☎
              </button>

            </div>

            {status && <p role="status">{status}</p>}
          </form>

        </div>
      </div>
    </section>
  );
}

export default Contact;
