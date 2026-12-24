
import { useState } from "react";

function Contact() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const recipient = "your-email@example.com";

    const emailBody = `
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
    `;

    const mailtoLink =
      `mailto:${recipient}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(emailBody)}`;

    window.location.href = mailtoLink;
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
              <a
                href="https://github.com/devan021203"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/devan021203
              </a>
            </div>

            <div className="contact-card">
              <h4>LinkedIn</h4>
              <a
                href="https://www.linkedin.com/in/devan-sonawane-ab555a375"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit My LinkedIn
              </a>
            </div>

          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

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

            <button type="submit">
              Send Message ↗
            </button>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;
