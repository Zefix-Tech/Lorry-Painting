import Image from 'next/image';

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container about-grid">
        <div className="about-image-wrapper">
          <Image
            src="/images/IMG-20260506-WA0004.jpg"
            alt="Workers painting a truck"
            width={600}
            height={450}
            className="about-image"
          />
          <div className="experience-badge">
            <span className="years">10+</span>
            <span className="text">Years of <br />Excellence</span>
          </div>
        </div>
        <div className="about-content">
          <h2 className="section-title">Superior Painting <br /><span className="text-gradient">Craftsmanship</span></h2>
          <p className="about-text">
            At Athanur Amman Lorry Painting, we specialize in delivering heavy-duty aesthetic perfection. Our workshop 
            is equipped with the latest spray booth technology and operated by a team of highly skilled 
            artisans who understand the demands of the road.
          </p>
          <div className="points-list">
            <div className="point-item">
              <span className="point-icon">✓</span>
              <div>
                <h4>Experienced Team</h4>
                <p>Over 15 years in the heavy vehicle painting industry.</p>
              </div>
            </div>
            <div className="point-item">
              <span className="point-icon">✓</span>
              <div>
                <h4>Premium Quality</h4>
                <p>We use only high-grade, durable paints for long-lasting finish.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
