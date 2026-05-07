import type { FC } from "react";

export interface SectionTitleProps {
  kicker: string;
  title: string;
  align?: "left" | "center";
}

const SectionTitle: FC<SectionTitleProps> = ({ kicker, title, align = "left" }) => {
  const alignClass = align === "center" ? "items-center text-center" : "items-start text-left";
  const underlineClass = align === "center" ? "mx-auto" : "";
  return (
    <div className={`flex flex-col ${alignClass} gap-4 mb-12 md:mb-16`}>
      <span className="font-body text-xs uppercase tracking-widest text-red font-medium">
        {kicker}
      </span>
      <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl text-graphite leading-[1.2] max-w-4xl">
        {title}
      </h2>
      <span className={`block h-px w-16 bg-red ${underlineClass}`} aria-hidden="true" />
    </div>
  );
};

export default SectionTitle;
