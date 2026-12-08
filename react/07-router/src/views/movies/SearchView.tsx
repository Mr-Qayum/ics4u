import { Box, Heading, Text } from "@radix-ui/themes";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ImageGrid, Loading, Pagination, SearchBar } from "../../components";
import { RATE_LIMIT_DELAY, SEARCH_ENDPOINT } from "../../constants";
import { useDebounce, useTmdb } from "../../hooks";
import type { ImageCell, MovieResponse } from "../../types";
import { getImageUrl } from "../../utils";

export const SearchView = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState<number>(1);
  const debouncedQuery = useDebounce(query, RATE_LIMIT_DELAY);
  const { data } = useTmdb<MovieResponse>(SEARCH_ENDPOINT, { page, query: debouncedQuery });

  const gridData: ImageCell[] = (data?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    primaryText: result.original_title,
  }));

  if (!data) {
    return <Loading />;
  }

  return (
    <>
      <Heading size="8">Search</Heading>
      <Box>
        <SearchBar onChange={(event) => setQuery(event.target.value)} value={query} />
      </Box>
      {data.results.length > 0 ? (
        <Box>
          <ImageGrid images={gridData} onClick={(image) => navigate(`/movie/${image.id}/reviews`)} />
          <Pagination maxPages={data.total_pages} onClick={setPage} page={page} />
        </Box>
      ) : (
        <Text>No search results found</Text>
      )}
    </>
  );
};
