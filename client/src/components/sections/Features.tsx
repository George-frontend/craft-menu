import { Pencil, QrCode, Languages, ShieldAlert } from "lucide-react";
import { FeatureCard } from "../ui/FeatureCard";
import type { Feature } from "../ui/FeatureCard";

const features: Feature[] = [
  {
    icon: Pencil,
    title: "Easy editing",
    text: "Change prices and dishes in seconds.",
  },
  {
    icon: QrCode,
    title: "Ready QR code",
    text: "Download it and print it for every table.",
  },
  {
    icon: Languages,
    title: "Three languages",
    text: "Bulgarian, English and Russian for your guests.",
  },
  {
    icon: ShieldAlert,
    title: "Allergens and availability",
    text: "Mark allergens and hide sold-out dishes.",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-12 bg-surface-muted">
      <div className="max-w-7xl mx-auto px-4 flex flex-col gap-4">
        <h2 className="text-center font-bold text-3xl"><span className="text-primary">What you </span>get ?</h2>
        
        <p className="text-center text-sm text-text-muted">Everything you need to create, manage and grow your restaurant menu</p>

        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <FeatureCard key={title} icon={Icon} title={title} text={text} />
          ))}
        </ul>
      </div>
    </section>
  );
};