import { API_PATHS } from "@/shared/config/site-config";
import { type HomePageResponse } from "../model/home-page-response";

export const fetchHomePage = async (): Promise<HomePageResponse> => {
  const API_URL = API_PATHS.MAIN || "";

  const response = await fetch(API_URL, {
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch home page: ${response.status}`);
  }

  return response.json();
};
