import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "View our portfolio of completed construction projects in Newcastle and the North East. Extensions, new builds, renovations, and commercial fit-outs.",
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
