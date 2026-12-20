import { Link } from "react-router-dom";
import logo from "../../assets/icons/cm-logo.svg";

export const PublicNavbar = () => {
  return (
    <header>
      <nav aria-label="Main">
        <Link to="/">
          <img src={logo} alt="Craft Menu" />
        </Link>

        <div>
          <Link to="/sign-in">Sign In</Link>
          <Link to="/sign-up">Sign Up</Link>
        </div>
      </nav>
    </header>
  );
};