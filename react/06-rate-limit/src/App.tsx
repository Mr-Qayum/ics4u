import { Container, Flex, Grid, Heading, Inset, Section, Text } from "@radix-ui/themes";
import { useState } from "react";
import { DetailItem, ImageGrid, Loading, Modal, Pagination, SearchBar, ToggleGroup } from "./components";
import { MOVIE_ENDPOINT, SEARCH_ENDPOINT } from "./constants";
import { useDebounce, useThrottle, useTmdb } from "./hooks";
import type { ImageCell, MovieResponse, SearchResponse } from "./types";
import { getImageUrl } from "./utils";

export const App = () => {
  const [mode, setMode] = useState<string>("debounce");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [id, setId] = useState<number | null>(null);
  const [page, setPage] = useState<number>(1);
  const debouncedQuery = useDebounce<string>(searchQuery, 500);
  const throttledQuery = useThrottle<string>(searchQuery, 2000);
  const rateLimitedQuery = mode === "debounce" ? debouncedQuery : throttledQuery;
  const { data: search } = useTmdb<SearchResponse>(SEARCH_ENDPOINT, { page, query: rateLimitedQuery });
  const { data: movie } = useTmdb<MovieResponse>(`${MOVIE_ENDPOINT}/${id}`, { page });

  const gridData: ImageCell[] = (search?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    primaryText: result.original_title,
  }));

  if (!search) {
    return <Loading />;
  }

  return (
    <Container size="4">
      <Section size="1">
        <Flex direction="column" gap="5">
          <Heading size="8">Search</Heading>
          <ToggleGroup
            onChange={(value) => setMode(value)}
            options={[
              { label: "Debounce", value: "debounce" },
              { label: "Throttle", value: "throttle" },
            ]}
            value={mode}
          />
          <SearchBar onChange={(event) => setSearchQuery(event.target.value)} value={searchQuery} />
          <ImageGrid images={gridData} onClick={(image) => setId(image.id)} />
          <Pagination maxPages={search.total_pages} onClick={setPage} page={page} />
        </Flex>
      </Section>
      <Modal isOpen={!!id} onClose={() => setId(null)}>
        {movie && (
          <Grid columns="2" gap="8">
            <Inset clip="padding-box" pr="current" side="left">
              <img alt={movie.title} src={getImageUrl(movie.poster_path)} style={{ height: "100%", objectFit: "cover", width: "100%" }} />
            </Inset>
            <Flex direction="column" gap="5">
              <Heading size="8">{movie.title}</Heading>
              <Text color="gray" size="3" style={{ lineHeight: "1.6" }}>
                {movie.overview}
              </Text>
              <Grid columns="2" gap="4">
                <DetailItem label="Release" value={movie.release_date} />
                <DetailItem label="Rating" value={movie.vote_average} />
              </Grid>
            </Flex>
          </Grid>
        )}
      </Modal>
    </Container>
  );
};
