import { Link } from "react-router-dom";
import heroImage from "../../assets/images/hero.png";
import { buttonStyles } from "../ui/buttonStyles";

export const Hero = () => {
  return (
    <section className="grid lg:grid-cols-2 px-4 py-10 mx-auto max-w-7xl gap-12 items-center">
      <div className="flex flex-col gap-4 text-center lg:text-left">
        <h1 className="font-bold text-text text-3xl md:text-4xl lg:text-5xl">
            <span>Digital menus,</span> <span className="block text-primary">made simple for restaurants</span>
        </h1>

        <p className="text-text-muted max-w-md mx-auto leading-relaxed text-base md:text-lg lg:mx-0">
          Add your dishes, get a QR code, and let your guests open the menu
          straight from their phone. Made for restaurants, cafes and bars.
        </p>

        <div className="flex gap-4 justify-center lg:justify-start">
          <Link to="/sign-up" className={buttonStyles("primary")}>Create menu</Link>
          <a href="#features" className={buttonStyles("secondary")}>See features</a>
        </div>

        <p className="text-sm text-text-subtle">No app to install. Free to start.</p>
      </div>

      <img
        src={heroImage}
        alt="example menu"
        className="aspect-4/3 w-full rounded-xl object-cover shadow-card"
      />
    </section>
  );
};