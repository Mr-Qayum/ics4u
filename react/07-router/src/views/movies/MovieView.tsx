import { AspectRatio, Box, Grid, Heading, Inset, Text } from "@radix-ui/themes";
import { Outlet, useNavigate, useParams } from "react-router-dom";
import { DetailItem, LinkGroup, Loading, Modal } from "../../components";
import { MOVIE_ENDPOINT } from "../../constants";
import { useTmdb } from "../../hooks";
import type { MovieResponse } from "../../types";
import { getBackdropUrl, getImageUrl } from "../../utils";

export const MovieView = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { data } = useTmdb<MovieResponse>(`${MOVIE_ENDPOINT}/${id}`, { append_to_response: "videos" });

  const trailerVideo =
    data?.videos?.results.find(
      (video) => video.site === "YouTube" && video.type === "Trailer" && video.name?.toLowerCase().includes("official"),
    ) || data?.videos?.results.find((video) => video.site === "YouTube" && video.type === "Trailer");

  if (!data) {
    return <Loading />;
  }

  return (
    <Modal isOpen={!!data} onClose={() => navigate(-1)}>
      <Grid>
        <Inset clip="padding-box" side="top">
          <img
            alt={data.title}
            src={getBackdropUrl(data.backdrop_path)}
            style={{ display: "block", height: "200px", objectFit: "cover", width: "100%" }}
          />
        </Inset>
        <Grid columns="auto 1fr" gap="5" p="3" style={{ alignItems: "start" }}>
          <Box style={{ width: "200px" }}>
            <img
              alt={data.title}
              src={getImageUrl(data.poster_path)}
              style={{ borderRadius: "var(--radius-3)", display: "block", width: "100%" }}
            />
          </Box>
          <Grid gap="3">
            <Heading size="8">{data.title}</Heading>
            <Text size="3" style={{ lineHeight: "1.6" }}>
              {data.overview}
            </Text>
            <Grid columns="2" gap="4">
              <DetailItem label="Release" value={data.release_date} />
              <DetailItem label="Rating" value={data.vote_average} />
            </Grid>
            {trailerVideo ? (
              <AspectRatio ratio={16 / 9}>
                <iframe
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  src={`https://www.youtube.com/embed/${trailerVideo.key}`}
                  style={{ border: "none", borderRadius: "var(--radius-3)", height: "100%", width: "100%" }}
                  title={trailerVideo.name}
                />
              </AspectRatio>
            ) : (
              <Text size="2">No trailer available</Text>
            )}
          </Grid>
        </Grid>
        <Grid gap="4">
          <LinkGroup items={[{ label: "Reviews", to: "reviews" }]} />
          <Outlet />
        </Grid>
      </Grid>
    </Modal>
  );
};
