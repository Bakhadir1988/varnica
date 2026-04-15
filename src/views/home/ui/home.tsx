"use client";

import { useQuery } from "@tanstack/react-query";
import { CatalogSection, FeedbackSection, HomeAbout, Tizers } from "@/widgets";
import { homePageQueryOptions } from "../config/home-page-query";

export const HomePage = () => {
  const { data } = useQuery(homePageQueryOptions);

  const blocks = data?.blocks ?? [];

  if (!blocks.length) {
    return null;
  }

  console.log("blocks", blocks);

  return (
    <main>
      {blocks.map((block) => {
        switch (block.manual_url) {
          case "advantages":
            return <Tizers key={block.item_id} data={block} />;
          case "sections":
            return <CatalogSection key={block.item_id} data={block} />;
          case "about":
            return <HomeAbout key={block.item_id} data={block} />;
          default:
            return null;
        }
      })}
      <FeedbackSection />
    </main>
  );
};
