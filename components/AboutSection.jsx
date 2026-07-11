export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        <h2 className="about-title">About Daily Control</h2>
        <p className="about-text">
          Daily Control is a premium digital newsroom committed to delivering accurate, timely, and deeply
          engaging news across Technology, Business, Sports, Entertainment, Science, and Health. Our automated
          engine fetches real-time stories from 40,000+ global sources and presents them with editorial
          precision.
        </p>
        <p className="about-text">
          We are dedicated to journalistic integrity and transparency, providing our readers with the fastest,
          cleanest news experience on the web.
        </p>
        <div className="about-links">
          <a href="#privacy" id="privacy" className="about-link about-link-primary">Privacy Policy</a>
          <a href="#disclaimer" id="disclaimer" className="about-link about-link-secondary">Disclaimer</a>
          <a href="#contact" id="contact" className="about-link about-link-secondary">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
