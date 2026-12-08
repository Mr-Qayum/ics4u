import { Box, Button, Flex, Heading, Section, Text } from "@radix-ui/themes";
import { useNavigate } from "react-router-dom";

export const HomeView = () => {
  const navigate = useNavigate();

  return (
    <Box className="min-h-screen bg-gray-9 text-white">
      <Flex direction="column" minHeight="100vh">
        <Flex align="center" flexGrow="1" justify="center" px="4">
          <Section className="text-center">
            <Flex align="center" direction="column" gap="5">
              <Heading size="9" trim="both" weight="bold">
                TMDB Explorer
              </Heading>
              <Text color="gray" size="5">
                Explore movies and discover people using a fast, modern interface.
              </Text>
              <Button onClick={() => navigate("/trending?interval=day&page=1")} size="3">
                Enter
              </Button>
            </Flex>
          </Section>
        </Flex>
        <Box className="p-5 text-center">
          <Text size="2">Built with React, Vite, React Router, and Radix Themes</Text>
        </Box>
      </Flex>
    </Box>
  );
};
