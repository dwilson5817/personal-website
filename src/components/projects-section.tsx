import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel.tsx";
import { Card, CardContent } from "@/components/ui/card.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { ExternalLink } from "lucide-react";
import FreeMarketFandango from "@/assets/free-market-fandango.png";
import CheckCharacterCalculator from "@/assets/check-character-calculator.png";

const projects = [
  {
    title: "Free Market Fandango",
    image: FreeMarketFandango,
    tags: ["python", "react"],
    description:
      "A stock market themed party app where purchases affected drink prices.  Players each have a card with a balance to purchase drinks, the prices of drinks are determined by the amount of purchases, and events which trigger randomly throughout the evening.",
    links: [
      {
        text: "UI code",
        href: "https://gitlab.dylanw.dev/free-market-fandango/frontend",
      },
      {
        text: "API code",
        href: "https://gitlab.dylanw.dev/free-market-fandango/api",
      },
      {
        text: "Visit",
        href: "https://market.dylanw.dev/",
      },
    ],
  },
  {
    title: "Check Character Calculator",
    image: CheckCharacterCalculator,
    tags: ["vue", "html/css"],
    description:
      "Argos stocks rooms use a voice system for moving items, a check character is used to confirm the system picked the operator up correctly.  I wrote this tool when I was in Argos to calculate the check character for unlabeled locations.",
    links: [
      {
        text: "Code",
        href: "https://gitlab.dylanw.dev/dylan/check-character-calculator",
      },
      {
        text: "Visit",
        href: "https://check.dylanw.dev/",
      },
    ],
  },
];

export const ProjectsSection = () => (
  <Carousel>
    <CarouselContent className="-ml-1">
      {projects.map(({ title, image, tags, description, links }) => (
        <CarouselItem key={title} className="pl-1 md:basis-1/2">
          <div className="p-1">
            <Card>
              <CardContent className="flex flex-col aspect-square items-center justify-center p-0 gap-2">
                <div className="flex-1 w-full">
                  <img
                    className="rounded-t-xl"
                    src={image}
                    alt={`Image of ${title}`}
                  />
                </div>
                <div className="flex flex-1 gap-3 flex-col items-center p-4 text-center">
                  <div className="flex gap-1">
                    <span className="text-2xl font-semibold">{title}</span>
                  </div>
                  <div className="flex gap-1">
                    {tags.map((tag) => (
                      <Badge key={tag} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <div>{description}</div>
                  <div className="flex gap-3">
                    {links.map(({ text, href }) => (
                      <a
                        href={href}
                        key={href}
                        className="font-bold hover:underline"
                      >
                        {text}{" "}
                        <ExternalLink className={"inline w-4 h-4 mb-1"} />
                      </a>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </CarouselItem>
      ))}
    </CarouselContent>
    <CarouselPrevious />
    <CarouselNext />
  </Carousel>
);
