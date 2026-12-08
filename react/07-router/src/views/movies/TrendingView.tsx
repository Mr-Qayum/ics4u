import { Flex, Heading } from "@radix-ui/themes";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ImageGrid, Loading, Pagination, ToggleGroup } from "../../components";
import { TRENDING_ENDPOINT } from "../../constants";
import { useTmdb } from "../../hooks";
import type { ImageCell, MovieResponse } from "../../types";
import { getImageUrl } from "../../utils";

export const TrendingView = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const interval = searchParams.get("interval") || "day";
  const page = Number(searchParams.get("page")) || 1;
  const { data } = useTmdb<MovieResponse>(`${TRENDING_ENDPOINT}/${interval}`, { page, time_window: interval });

  const handleIntervalChange = (value: string) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      next.set("interval", value);
      next.set("page", "1");
      return next;
    });
  };

  const handlePageChange = (newPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      next.set("page", String(newPage));
      return next;
    });
  };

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
      <Flex align="center" justify="between">
        <Heading size="8">Trending</Heading>
        <ToggleGroup
          onChange={handleIntervalChange}
          options={[
            { label: "Today", value: "day" },
            { label: "Week", value: "week" },
          ]}
          value={interval}
        />
      </Flex>
      <ImageGrid images={gridData} onClick={(image) => navigate(`/movie/${image.id}/reviews`)} />
      <Pagination maxPages={data.total_pages} onClick={handlePageChange} page={page} />
    </>
  );
};
