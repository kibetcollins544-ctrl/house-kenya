import "./Categories.css";

const categories = [
  { icon: "🏠", title: "Houses", count: "0 Properties" },
  { icon: "🏢", title: "Apartments", count: "0 Properties" },
  { icon: "🛏️", title: "Bedsitters", count: "0 Properties" },
  { icon: "🎓", title: "Hostels", count: "0 Properties" },
  { icon: "🏬", title: "Shops", count: "0 Properties" },
  { icon: "🏢", title: "Offices", count: "0 Properties" }
];

function Categories() {
  return (
    <section className="categories">

      <div className="container">

        <h2>Browse by Category</h2>

        <div className="category-grid">

          {categories.map((item, index) => (

            <div className="category-card" key={index}>

              <div className="icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <p>{item.count}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Categories;