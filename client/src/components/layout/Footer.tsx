import { Link } from "react-router-dom";
import logo from "../../assets/icons/cm-logo.svg";

type LegalLink = {
  to: string;
  label: string;
};

const legalLinks: LegalLink[] = [
  { to: "/terms-of-service", label: "Terms of service" },
  { to: "/privacy-policy", label: "Privacy policy" },
];

export const Footer = () => {
  return (
    <footer className="border-t border-border bg-surface-muted">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-6 md:flex-row md:justify-between">
        <div className="flex items-center gap-2">
          <img src={logo} alt="" className="h-10 w-auto" />
          <span className="font-semibold">Craft Menu</span>
        </div>

        <p className="text-sm text-text-muted">
          © {new Date().getFullYear()} Craft Menu. All rights reserved.
        </p>

        <nav aria-label="Legal">
          <ul className="flex items-center gap-4 text-sm text-text-muted">
            {legalLinks.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="underline decoration-transparent decoration-2 underline-offset-4 transition-colors duration-200 hover:text-text hover:decoration-primary"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
};