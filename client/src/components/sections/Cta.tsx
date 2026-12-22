import { Link } from "react-router-dom";
import { buttonStyles } from "../ui/buttonStyles";

export const Cta = () => {
  return (
    <section className="bg-surface py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-3xl mx-auto bg-primary rounded-xl flex flex-col items-center 
          text-center gap-4 py-10 px-4 md:px-6 md:py-12"
        >
          <h2 className="text-on-primary font-bold text-xl md:text-3xl">Ready to create your menu?</h2>
          <p className="text-on-primary/80 text-sm md:text-base">It only takes a few minutes. Free to start.</p>
          <Link to="/sign-up" className={buttonStyles('secondary')}>Create menu</Link>
        </div>
      </div>
    </section>
  );
};