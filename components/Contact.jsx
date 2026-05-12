export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <div className="contact-grid">
          <div className="contact-info">
            <h2 className="section-title">Get in <span className="text-gradient">Touch</span></h2>
            <p className="contact-desc">Ready to give your lorry a professional make-over? Contact us today for a free quote.</p>
            
            <div className="contact-methods">
              <div className="method-item">
                <span className="icon">📞</span>
                <div>
                  <h4>Phone</h4>
                  <p>+91 90427 36361</p>
                </div>
              </div>
              <div className="method-item">
                <span className="icon">📍</span>
                <div>
                  <h4>Workshop Address</h4>
                  <p>Athanur Amman Painting , Ramco Cement Factory opposite , Thammampatti road, Signipuram , Valappady, Salem – 636115</p>
                </div>
              </div>
            </div>

            <div className="contact-btns">
              <a href="https://wa.me/919042736361" className="whatsapp-btn">
                <span>💬</span> Chat on WhatsApp
              </a>
              <a 
                href="https://www.google.com/maps?q=11.637083,78.406417" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn-secondary"
                style={{ marginTop: '1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              >
                <span>📍</span> Open in Google Maps
              </a>
            </div>
          </div>
          <div className="contact-map">
            <iframe
              src="https://www.google.com/maps?q=11.637083,78.406417&z=15&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Athanur Amman Painting Location"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
