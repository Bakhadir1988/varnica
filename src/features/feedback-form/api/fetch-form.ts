import { API_PATHS } from "@/shared/config/site-config";
import { type FormResponse } from "../model/types";

export const fetchFormConfig = async (alias: string): Promise<FormResponse> => {
  const response = await fetch(`${API_PATHS.FORMS}${alias}/`, {
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch form: ${response.status}`);
  }

  return response.json();
};
