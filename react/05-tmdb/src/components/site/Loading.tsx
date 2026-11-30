import { Box, Flex, Spinner, Text } from "@radix-ui/themes";

export const Loading = () => {
  return (
    <Flex align="center" justify="center" style={{ minHeight: "100vh", width: "100%" }}>
      <Flex align="center" direction="column" gap="4">
        <Spinner size="3" style={{ height: "32px", width: "32px" }} />
        <Box style={{ textAlign: "center" }}>
          <Text size="5" style={{ display: "block" }} weight="bold">
            Loading Content
          </Text>
          <Text color="gray" size="2">
            Fetching the latest data for you...
          </Text>
        </Box>
      </Flex>
    </Flex>
  );
};
