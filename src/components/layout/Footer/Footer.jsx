import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-section">

          <h2>NyumbaHub</h2>

          <p>
            Kenya's smart property platform connecting landlords and tenants
            through verified listings.
          </p>

        </div>

        <div className="footer-section">

          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>Properties</li>
            <li>Landlords</li>
            <li>Tenants</li>
            <li>Contact</li>
          </ul>

        </div>

        <div className="footer-section">

          <h3>Support</h3>

          <ul>
            <li>Help Center</li>
            <li>FAQs</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>

        </div>

        <div className="footer-section">

          <h3>Contact</h3>

          <p>Email: kibetchumba376@gmail.com</p>

          <p>Phone: +254 710238445</p>

          <p>Eldoret, Kenya</p>

        </div>

      </div>

      <div className="footer-bottom">

        © 2026 NyumbaHub. All Rights Reserved.

      </div>

    </footer>
  );
}

export default Footer;