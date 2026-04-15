import { dehydrate, HydrationBoundary } from "@tanstack/react-query";
import { HomePage, homePageQueryOptions } from "@/views/home";
import { getQueryClient } from "./get-query-client";

export default async function Home() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery(homePageQueryOptions);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomePage />
    </HydrationBoundary>
  );
}
