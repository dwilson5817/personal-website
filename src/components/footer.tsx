export const Footer = () => (
  <div className="flex flex-1 flex-col md:flex-row gap-2 md:justify-center p-4">
    <p className="text-sm font-semibold">
      This website is open-source,{" "}
      <a
        className="font-bold hover:underline"
        href="https://gitlab.dylanw.dev/dylan/personal-website"
      >
        see the source
      </a>
      .
    </p>

    <p className="text-sm font-semibold">
      Made with &#x2764; in Dublin, Ireland &#x1f1ee;&#x1f1ea;.
    </p>
  </div>
);
