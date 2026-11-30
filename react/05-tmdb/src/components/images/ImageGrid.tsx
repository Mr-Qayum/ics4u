import { Box, Flex, Grid, Inset, Text } from "@radix-ui/themes";
import type { ImageCell } from "../../types";

type ImageGridProps = {
  images: ImageCell[];
  onClick: (image: ImageCell) => void;
};

export const ImageGrid = ({ images, onClick }: ImageGridProps) => {
  return (
    <Grid columns="5" gap="5">
      {images.map((image) => (
        <Box
          key={image.id}
          style={{
            backgroundColor: "var(--gray-3)",
            borderRadius: "var(--radius-3)",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <Box>
            <Inset>
              <img
                alt={image.primaryText}
                onClick={() => onClick(image)}
                src={image.imageUrl}
                style={{
                  display: "block",
                  height: "300px",
                  objectFit: "cover",
                  width: "100%",
                }}
              />
            </Inset>
            {(image.primaryText || image.secondaryText) && (
              <Flex align="center" direction="column" p="3">
                {image.primaryText && (
                  <Text size="2" truncate weight="bold">
                    {image.primaryText}
                  </Text>
                )}
                {image.secondaryText && (
                  <Text color="blue" size="2" truncate weight="bold">
                    {image.secondaryText}
                  </Text>
                )}
              </Flex>
            )}
          </Box>
        </Box>
      ))}
    </Grid>
  );
};
