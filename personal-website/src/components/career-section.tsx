const careerHistory = [
  {
    dates: "Sep 2023 - Present",
    title: "Software Development Engineer at Amazon",
    description:
      "I work on the DynamoDB console team, developing the console experience for DynamoDB and Keyspaces.",
  },
  {
    dates: "Jun 2022 - Sep 2022",
    title: "Software Development Engineer Intern at Amazon",
    description:
      "I interned on the DynamoDB console team, my intern project was developing an API to used for saving customer preferences.",
  },
  {
    dates: "Jul 2020 - Sep 2021",
    title: "Software Engineer Intern at iManage",
    description:
      "I worked in the Threat Manager Team, I primarily worked on automating our team's build infrastructure as code.",
  },
  {
    dates: "Sep 2018 to Jun 2023",
    title: "Queen's University Belfast",
    description:
      "I completed a Master of Engineering degree in Software Engineering and graduated with a 1st class honors degree.",
  },
];

export const CareerSection = () => (
  <ol className="relative border-s md:border-white/25">
    {careerHistory.map(({ dates, title, description }) => (
      <li key={title} className="my-4 ms-4">
        <div className="absolute w-3 h-3 rounded-full mt-2 -start-1.5 border border-orange-900/75 bg-orange-600" />
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>
        <time className="mb-1 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
          {dates}
        </time>
        <p className="text-base font-normal text-gray-500 dark:text-gray-400">
          {description}
        </p>
      </li>
    ))}
  </ol>
);
