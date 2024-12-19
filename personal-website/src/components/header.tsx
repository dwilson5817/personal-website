export const Header = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) => (
  <div className="flex md:flex-1 flex-col md:flex-row gap-2 md:justify-center md:items-end">
    <h1 className="font-bold text-4xl md:border-r-4 md:border-white/25 md:pr-4 md:mr-2">
      {title}
    </h1>
    <h2 className="font-semibold text-lg text-xl">{subtitle}</h2>
  </div>
);
