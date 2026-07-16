import '../styles/Footer.css'


function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-logo">
          <h2>🎬 Movie Explorer</h2>
          <p>Discover your favorite movies anytime, anywhere.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">Movies</a></li>
            <li><a href="#">Trending</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: movieexplorer@gmail.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Movie Explorer. All Rights Reserved.
      </p>
    </footer>
  );
}


 

export default Footer
