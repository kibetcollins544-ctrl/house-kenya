import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay">

        <div className="hero-content">

          <h1>Find Your Dream Home in Kenya</h1>

          <p>
            Search verified rental houses, apartments, hostels and commercial
            properties across Kenya.
          </p>

          <div className="hero-buttons">
            <button className="explore-btn">
              Explore Properties
            </button>

            <button className="landlord-btn">
              List Your Property
            </button>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;