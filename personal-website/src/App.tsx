import { ThemeProvider } from "@/components/theme-provider.tsx";
import { Navigation } from "@/components/navigation.tsx";
import { Footer } from "@/components/footer.tsx";
import { Section } from "@/components/section.tsx";
import { ProjectsSection } from "@/components/projects-section.tsx";
import { CareerSection } from "@/components/career-section.tsx";
import { Header } from "@/components/header.tsx";
import { Splash } from "@/components/splash.tsx";
import { AboutSection } from "@/components/about-section.tsx";

const sections = [
  {
    slug: "about",
    title: "About",
    subtitle: "A short introduction",
    Content: AboutSection,
  },
  {
    slug: "projects",
    title: "Projects",
    subtitle: "Things I've built",
    Content: ProjectsSection,
  },
  {
    slug: "career",
    title: "Career",
    subtitle: "A brief career history",
    Content: CareerSection,
  },
];

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div id="top">
        <Navigation
          links={sections.map(({ title, slug }) => ({
            text: title,
            href: `#${slug}`,
          }))}
        />

        <Splash />

        {sections.map(({ slug, title, subtitle, Content }) => (
          <Section key={title} slug={slug}>
            <Header title={title} subtitle={subtitle} />
            <Content />
          </Section>
        ))}

        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
