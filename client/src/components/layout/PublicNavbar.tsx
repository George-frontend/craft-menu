import { Link } from "react-router-dom";
export const PublicNavbar = () => {
  return (
    <nav className="flex flex-row items-center border-b border-border p-4 justify-between bg-surface-muted">
      <span>Carft Menu</span>

      <div className="flex flex-row gap-4">
        <Link to="/sign-in">Sign In</Link>

        <Link to="/sign-up">Sign Up</Link>
      </div>
    </nav>
  );
};
