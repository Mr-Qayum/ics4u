import { Button, Flex, Heading, Text } from "@radix-ui/themes";
import { useNavigate } from "react-router-dom";

export const ErrorView = () => {
  const navigate = useNavigate();

  return (
    <Flex align="center" direction="column" gap="4" justify="center" style={{ minHeight: "100vh" }}>
      <Heading size="9">404</Heading>
      <Text color="gray">Page not found</Text>
      <Button onClick={() => navigate(-1)} variant="solid">
        Back
      </Button>
    </Flex>
  );
};
