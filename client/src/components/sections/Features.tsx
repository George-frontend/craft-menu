import { Pencil, QrCode, Languages, ShieldAlert } from "lucide-react";
import type { LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  text: string;
};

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
    <section id="features">
      <div>
        <h2>Everything you need</h2>

        <ul>
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title}>
              <Icon aria-hidden="true" />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};