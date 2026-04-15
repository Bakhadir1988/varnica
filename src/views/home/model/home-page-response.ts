export type HomePageResponse = {
  meta?: {
    seo_title?: string | null;
    seo_description?: string | null;
    seo_keywords?: string | null;
    h1?: string | null;
    robots?: string | null;
  } | null;
  blocks?:
    | {
        item_id: string;
        manual_url: string;
        title: string;
        image?: string | null;
        text?: string | null;
        file?: string | null;
        poster?: string | null;
        iframe?: string | null;
        items?: {
          item_id: string;
          title: string;
          text: string;
        }[];
        catalog?: {
          item_id: string;
          title: string;
          url: string;
          imgs: string[];
        }[];
      }[]
    | null;
};
