import { Link } from "react-router-dom";

export const Hero = () => {
  return (
    <section>
      <div>
        <h1>
          <span>Digital menus,</span> <span>made simple for restaurants</span>
        </h1>

        <p>
          Add your dishes, get a QR code, and let your guests open the menu
          straight from their phone. Made for restaurants, cafes and bars.
        </p>

        <div>
          <Link to="/sign-up">Create menu</Link>
          <a href="#features">See features</a>
        </div>

        <p>No app to install. Free to start.</p>
      </div>
    </section>
  );
};