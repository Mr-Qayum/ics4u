import { Box, Card, Flex, Heading, Text } from "@radix-ui/themes";
import { useParams } from "react-router-dom";
import { Loading } from "../../components";
import { MOVIE_ENDPOINT } from "../../constants";
import { useTmdb } from "../../hooks";
import type { ReviewsResponse } from "../../types/endpoints";

export const ReviewsView = () => {
  const { id } = useParams();
  const { data } = useTmdb<ReviewsResponse>(`${MOVIE_ENDPOINT}/${id}/reviews`, {});

  if (!data) {
    return <Loading />;
  }

  return (
    <Box p="5">
      <Heading mb="5" size="6">
        Reviews
      </Heading>
      {data.results.length > 0 ? (
        <Flex direction="column" gap="4">
          {data.results.slice(0, 5).map((review) => (
            <Card key={review.id} variant="surface">
              <Heading color="gray" mb="2" size="3">
                By {review.author}
              </Heading>
              <Text color="gray" size="2" style={{ lineHeight: "1.6" }}>
                {review.content}
              </Text>
            </Card>
          ))}
        </Flex>
      ) : (
        <Text color="gray">No reviews available</Text>
      )}
    </Box>
  );
};
