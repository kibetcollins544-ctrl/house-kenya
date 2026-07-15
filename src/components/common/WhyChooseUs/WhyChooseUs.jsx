import "./WhyChooseUs.css";

const features = [
  {
    icon: "🏠",
    title: "Verified Properties",
    description: "Every property is reviewed before it appears on NyumbaHub."
  },
  {
    icon: "📍",
    title: "Smart Location Search",
    description: "Find houses by county, town, estate or nearby landmarks."
  },
  {
    icon: "💳",
    title: "Secure Payments",
    description: "Future M-Pesa integration for safe rent and booking payments."
  },
  {
    icon: "🤖",
    title: "AI Recommendations",
    description: "Get property suggestions based on your budget and preferences."
  },
  {
    icon: "📅",
    title: "Book House Viewings",
    description: "Schedule property visits directly with landlords."
  },
  {
    icon: "💬",
    title: "Instant Chat",
    description: "Communicate with landlords without sharing phone numbers."
  }
];

function WhyChooseUs() {
  return (
    <section className="why">

      <div className="container">

        <h2>Why Choose NyumbaHub?</h2>

        <div className="feature-grid">

          {features.map((feature, index) => (
            <div className="feature-card" key={index}>

              <div className="feature-icon">
                {feature.icon}
              </div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default WhyChooseUs;