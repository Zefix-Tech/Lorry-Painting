export default function WhyChooseUs() {
  const reasons = [
    { title: 'High Quality Paint', description: 'We use industrial-grade, weather-resistant paints from world-class brands.' },
    { title: 'Experienced Painters', description: 'Our team consists of specialists with decades of experience in heavy machinery.' },
    { title: 'Fast Service', description: 'Minimized downtime for your fleet with our optimized painting workflow.' },
    { title: 'Affordable Price', description: 'Premium quality services at competitive industrial rates.' },
  ];

  return (
    <section className="section-padding bg-alt">
      <div className="container">
        <div className="why-grid">
          <div className="why-content">
            <h2 className="section-title">Why <span className="text-gradient">Choose Us?</span></h2>
            <p className="why-intro">
              We understand that your lorry is more than just a vehicle; it\'s your business identity. 
              We provide the protection and aesthetic excellence your fleet deserves.
            </p>
            <div className="reasons-list">
              {reasons.map((reason, index) => (
                <div key={index} className="reason-item">
                  <div className="reason-dot"></div>
                  <div>
                    <h4>{reason.title}</h4>
                    <p>{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="why-stats">
            <div className="stat-card">
              <h3>500+</h3>
              <p>Vehicles Painted</p>
            </div>
            <div className="stat-card accent">
              <h3>100%</h3>
              <p>Satisfaction Rate</p>
            </div>
            <div className="stat-card">
              <h3>24/7</h3>
              <p>Support</p>
            </div>
            <div className="stat-card">
              <h3>15+</h3>
              <p>Years Experience</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
