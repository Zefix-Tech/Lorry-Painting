export default function Services() {
  const services = [
    { title: 'Full Body Lorry Painting', icon: '🚚' },
    { title: 'Truck Cabin Painting', icon: '🚛' },
    { title: 'Custom Design Painting', icon: '🎨' },
    { title: 'Vehicle Touch-up Work', icon: '✨' },
    { title: 'Logo & Lettering Painting', icon: '🖋️' },
    { title: 'Anti-Corrosion Coating', icon: '🛡️' },
  ];

  return (
    <section id="services" className="section-padding bg-alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our <span className="text-gradient">Services</span></h2>
          <p>Comprehensive painting solutions for heavy machinery and commercial vehicles.</p>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>Industrial-grade finish using premium paints for maximum durability and weather resistance.</p>
              <div className="hover-accent"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
