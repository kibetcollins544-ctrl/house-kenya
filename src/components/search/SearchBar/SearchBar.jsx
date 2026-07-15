import "./SearchBar.css";

function SearchBar() {
  return (
    <section className="search-section">

      <div className="search-container">

        <h2>Search for Your Perfect Home</h2>

        <form className="search-form">

          <input
            type="text"
            placeholder="County"
          />

          <input
            type="text"
            placeholder="Town / City"
          />

          <select>
            <option>Property Type</option>
            <option>Apartment</option>
            <option>Bedsitter</option>
            <option>Single Room</option>
            <option>Hostel</option>
            <option>Office</option>
            <option>Shop</option>
          </select>

          <select>
            <option>Bedrooms</option>
            <option>1 Bedroom</option>
            <option>2 Bedrooms</option>
            <option>3 Bedrooms</option>
            <option>4+ Bedrooms</option>
          </select>

          <button type="submit">
            Search
          </button>

        </form>

      </div>

    </section>
  );
}

export default SearchBar;