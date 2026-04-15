import { fetchHomePage } from "../api/fetch-home-page";

export const homePageQueryOptions = {
  queryKey: ["home-page"],
  queryFn: fetchHomePage,
};
