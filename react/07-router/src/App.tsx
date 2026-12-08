import { Flex, Heading } from "@radix-ui/themes";
import { Route, Routes } from "react-router";
import { LinkGroup } from "./components";
import { MainLayout } from "./layouts";
import { ErrorView, HomeView, MovieView, ReviewsView, SearchView, TrendingView } from "./views";

export const App = () => {
  return (
    <Routes>
      <Route element={<HomeView />} path="/"></Route>
      <Route
        element={
          <MainLayout>
            <Flex align="center" gap="6">
              <Heading>TMDB Explorer</Heading>
              <LinkGroup
                items={[
                  { label: "Trending", to: "/trending?interval=day&page=1" },
                  { label: "Search", to: "/search" },
                ]}
              />
            </Flex>
          </MainLayout>
        }
      >
        <Route element={<TrendingView />} path="/trending" />
        <Route element={<SearchView />} path="/search" />
        <Route element={<MovieView />} path="/movie/:id">
          <Route element={<ReviewsView />} path="reviews" />
        </Route>
      </Route>
      <Route element={<ErrorView />} path="*" />
    </Routes>
  );
};
