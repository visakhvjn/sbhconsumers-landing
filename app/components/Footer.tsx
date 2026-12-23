export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <div className="mark">SBH</div>
            <p>Ingredient-first skincare for men who seek more. Launching soon.</p>
          </div>
          <div>
            <h2 className="foot-head">Contact</h2>
            <ul className="foot-list">
              <li>
                Tel.: <a href="tel:+919674308114">+91 96743 08114</a>
              </li>
              <li>
                <a href="mailto:info@sbhconsumers.com">info@sbhconsumers.com</a>
              </li>
              <li>
                <a href="mailto:sbhconsumers@gmail.com">sbhconsumers@gmail.com</a>
              </li>
              <li>
                <span className="foot-label">For queries or grievances:</span> Indrasish Majumder
              </li>
            </ul>
          </div>
          <div>
            <h2 className="foot-head">Company</h2>
            <address className="foot-address">
              <p>
                <strong>SBH Consumers Private Limited</strong>
              </p>
              <p>CIN: U47912KA2026PTC227356</p>
              <p>
                Registered Office: Innov8 Prestige Tech Platina, 11th Floor, No. 32/2, 34/1,
                Kadabisanahalli, Bangalore &ndash; 560087, Karnataka, India
              </p>
            </address>
          </div>
        </div>
        <div className="foot-bottom">
          <p>
            The skin guide shares general skincare information and is not a substitute for medical
            advice.
          </p>
          <p className="foot-copy">&copy; 2026 SBH Consumers Private Limited</p>
        </div>
      </div>
    </footer>
  );
}
