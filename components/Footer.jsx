export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h2 className="brand-logo"><span className="text-gradient">Athanur Amman Painting</span></h2>
          <p>Premium Lorry & Heavy Vehicle Painting Services. Professional finish, guaranteed durability.</p>
        </div>
        
        <div className="footer-links">
          <h4>Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#portfolio">Portfolio</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Social Media</h4>
          <div className="social-icons">
            <a href="#" className="social-icon">Instagram</a>
            <a href="#" className="social-icon">Facebook</a>
            <a href="#" className="social-icon">YouTube</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Athanur Amman Lorry Painting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
