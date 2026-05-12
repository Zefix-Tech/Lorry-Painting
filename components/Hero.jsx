import Image from 'next/image';

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>
      <Image
        src="/images/hero-bg-premium.png"
        alt="Lorry Painting background"
        fill
        className="hero-image"
        priority
      />
      <div className="container hero-content">
        <h1 className="hero-title">
          <span className="text-gradient">Athanur Amman</span> <br />
          LORRY PAINTING
        </h1>
        <p className="hero-tagline">Professional Lorry & Heavy Vehicle Painting Services</p>
        <div className="hero-btns">
          <a href="#portfolio" className="btn-primary">View Our Work</a>
          <a href="#contact" className="btn-secondary">Contact Us</a>
        </div>
      </div>
    </section>
  );
}
