import { useState } from "react";
import { Button } from "@/components/ui/button.tsx";

interface Section {
  text: string;
  href: string;
}

interface NavigationProps {
  links: Section[];
}

const socials = [
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 16 16"
      >
        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
      </svg>
    ),
    href: "https://gitlab.dylanw.dev",
  },
  {
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="w-6 h-6"
        fill="currentColor"
        viewBox="0 0 16 16"
      >
        <path d="m15.734 6.1-.022-.058L13.534.358a.57.57 0 0 0-.563-.356.6.6 0 0 0-.328.122.6.6 0 0 0-.193.294l-1.47 4.499H5.025l-1.47-4.5A.572.572 0 0 0 2.47.358L.289 6.04l-.022.057A4.044 4.044 0 0 0 1.61 10.77l.007.006.02.014 3.318 2.485 1.64 1.242 1 .755a.67.67 0 0 0 .814 0l1-.755 1.64-1.242 3.338-2.5.009-.007a4.05 4.05 0 0 0 1.34-4.668Z" />
      </svg>
    ),
    href: "https://www.linkedin.com/in/dylanwilsondev/",
  },
];

export const Navigation = ({ links }: NavigationProps) => {
  const [dropdownActive, setDropdownActive] = useState(false);

  return (
    <div className="flex flex-1 sticky top-0 place-content-center p-4 backdrop-blur-lg border-white/25 border-b z-50">
      <div className="flex flex-col md:flex-row flex-1 gap-4 max-w-screen-lg">
        <div className="flex flex-1">
          <div className="flex-1 content-center">
            <a href="#top" className="text-lg font-bold">
              Dylan Wilson
            </a>
          </div>
          <div className="md:hidden">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setDropdownActive(!dropdownActive)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 16 16"
              >
                <path
                  fillRule="evenodd"
                  d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
                />
              </svg>
            </Button>
          </div>
        </div>
        <div className="hidden md:grid basis-1/3 grid-flow-row md:grid-flow-col auto-cols-max gap-6 md:place-content-center">
          {links.map(({ text, href }) => (
            <a
              href={href}
              key={href}
              className="font-semibold opacity-70 hover:opacity-90"
            >
              {text}
            </a>
          ))}
        </div>
        <div className="hidden md:grid basis-1/3 grid-flow-col auto-cols-max gap-4 justify-end content-center">
          {socials.map(({ icon, href }) => (
            <a href={href} key={href} className="opacity-70 hover:opacity-90">
              {icon}
            </a>
          ))}
        </div>
        {dropdownActive && (
          <div className="flex md:hidden flex-col gap-6">
            <div className="flex flex-col gap-2">
              {links.map(({ text, href }) => (
                <a
                  href={href}
                  className="font-semibold opacity-70 hover:opacity-90"
                >
                  {text}
                </a>
              ))}
            </div>
            <div className="flex gap-4">
              {socials.map(({ icon, href }) => (
                <a href={href} className="opacity-70 hover:opacity-90">
                  {icon}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
