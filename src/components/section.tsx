import { PropsWithChildren } from "react";

export const Section = ({
  slug,
  children,
}: PropsWithChildren<{ slug: string }>) => (
  <div
    id={slug}
    className="flex flex-1 justify-center px-4 py-6 border-white/25 border-b"
  >
    <div className="flex flex-1 flex-col gap-6 justify-center max-w-screen-lg">
      {children}
    </div>
  </div>
);
