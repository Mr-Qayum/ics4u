import { Container, Flex, Grid, Heading, Inset, Section, Text } from "@radix-ui/themes";
import axios from "axios";
import { useEffect, useState } from "react";
import { DetailItem, ImageGrid, Loading, Modal, Pagination } from "./components";
import { MOVIE_ENDPOINT, NOW_PLAYING_ENDPOINT } from "./constants";
import type { ImageCell, MovieResponse } from "./types";
import { getImageUrl } from "./utils";

export const App = () => {
  const [movies, setMovies] = useState<MovieResponse | null>(null);
  const [movie, setMovie] = useState<MovieResponse | null>(null);
  const [page, setPage] = useState<number>(1);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get<MovieResponse>(NOW_PLAYING_ENDPOINT, {
          params: {
            api_key: import.meta.env.VITE_TMDB_API_KEY,
            page,
          },
        });

        setMovies(response.data);
      } catch (error) {
        console.error("Failed to fetch movies:", error);
      }
    };

    fetchMovies();
  }, [page]);

  const fetchMovie = async (id: number) => {
    try {
      const response = await axios.get<MovieResponse>(`${MOVIE_ENDPOINT}/${id}`, {
        params: {
          api_key: import.meta.env.VITE_TMDB_API_KEY,
        },
      });

      setMovie(response.data);
    } catch (error) {
      console.error("Failed to fetch movie details", error);
    }
  };

  const gridData: ImageCell[] = (movies?.results ?? []).map((result) => ({
    id: result.id,
    imageUrl: getImageUrl(result.poster_path),
    primaryText: result.original_title,
  }));

  if (!movies) {
    return <Loading />;
  }

  return (
    <Container size="4">
      <Section size="1">
        <Flex direction="column" gap="5">
          <Heading size="8">Now Playing</Heading>
          <ImageGrid images={gridData} onClick={(image) => fetchMovie(image.id)} />
          <Pagination maxPages={movies.total_pages} onClick={setPage} page={page} />
        </Flex>
      </Section>
      <Modal isOpen={!!movie} onClose={() => setMovie(null)}>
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
