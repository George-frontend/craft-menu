import { Link } from "react-router-dom";
import logo from "../../assets/icons/cm-logo.svg";
import { buttonStyles } from "../ui/buttonStyles";

export const PublicNavbar = () => {
  return (
    <header className="bg-surface border-b border-border">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between p-4"
      >
        <Link to="/">
          <img src={logo} alt="Craft Menu" className="w-auto h-10" />
        </Link>

        <div className="flex items-center gap-3">
          <Link to="/sign-in" className={buttonStyles("secondary")}>Sign In</Link>
          <Link to="/sign-up" className={buttonStyles("primary")}>Sign Up</Link>
        </div>
      </nav>
    </header>
  );
};
