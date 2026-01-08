import { ReactNode } from "react";
import { SectionTitle } from "./title";
import { mw } from "@/lib/constants";

export const HomeSection = ({
  title,
  desc,
  children,
}: {
  title: string;
  desc?: string;
  children?: ReactNode;
}) => {
  return (
    <div className={`py-24 bg-background max-w-[1280px] mx-auto px-4`}>
      <SectionTitle desc={desc} text={title} />
      <div className="w-full mt-16">{children}</div>
    </div>
  );
};
