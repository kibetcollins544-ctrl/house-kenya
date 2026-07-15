import Sidebar from "./components/Sidebar";
import "./Landlord.css";

function Landlord() {
  return (

    <div className="dashboard">

      <Sidebar />

      <div className="main-content">

        <h1>Welcome, Collins 👋</h1>

        <p>
          Manage all your rental properties from one dashboard.
        </p>

      </div>

    </div>

  );
}

export default Landlord;