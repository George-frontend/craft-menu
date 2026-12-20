import { Link } from "react-router-dom";
import logo from "../../assets/icons/cm-logo.svg";

export const PublicNavbar = () => {
  return (
    <header>
      <nav
        aria-label="Main"
        className="flex flex-row p-4 items-center mx-auto justify-between"
      >
        <Link to="/">
          <img src={logo} alt="Craft Menu" className="w-auto h-10" />
        </Link>

        <div className="flex flex-row p-4 items-center gap-4">
          <Link to="/sign-in">Sign In</Link>
          <Link to="/sign-up">Sign Up</Link>
        </div>
      </nav>
    </header>
  );
};
