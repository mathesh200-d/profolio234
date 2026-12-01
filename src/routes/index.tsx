import { createFileRoute } from "@tanstack/react-router";
import { PortfolioPage } from "@/components/portfolio/portfolio-page";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mathesh Mithra M | AI, Machine Learning & Computer Vision Developer" },
      {
        name: "description",
        content:
          "Portfolio of Mathesh Mithra M, a Computer Science Engineering student focused on AI, Machine Learning, Computer Vision, IoT and intelligent systems.",
      },
      {
        property: "og:title",
        content: "Mathesh Mithra M | AI, Machine Learning & Computer Vision Developer",
      },
      {
        property: "og:description",
        content:
          "Portfolio of Mathesh Mithra M, a Computer Science Engineering student focused on AI, Machine Learning, Computer Vision, IoT and intelligent systems.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Mathesh Mithra M | AI, Machine Learning & Computer Vision Developer",
      },
      {
        name: "twitter:description",
        content:
          "Portfolio of Mathesh Mithra M, a Computer Science Engineering student focused on AI, Machine Learning, Computer Vision, IoT and intelligent systems.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return <PortfolioPage />;
}
