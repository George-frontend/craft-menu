import type { LucideIcon } from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  title: string;
  text: string;
};
export const FeatureCard = ({ icon: Icon, title, text }: Feature) => {
  return (
    <li className="bg-surface-card border border-border rounded-xl shadow-card p-4 md:p-6 *
        flex flex-col gap-1 text-center items-center transition duration-200 hover:scale-105 hover:shadow-lg"
    >
      <Icon aria-hidden="true" className="text-primary size-6 md:size-8" />
      <h3 className="text-text semibold text-base md:text-lg">{title}</h3>
      <p className="text-sm text-text-muted">{text}</p>
    </li>
  );
};
