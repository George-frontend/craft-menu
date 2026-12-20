import { Link } from "react-router-dom";

export const Cta = () => {
  return (
    <section>
      <div>
        <h2>Ready to create your menu?</h2>
        <p>It only takes a few minutes. Free to start.</p>
        <Link to="/sign-up">Create menu</Link>
      </div>
    </section>
  );
};