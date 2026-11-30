import { Box, Card, Code, Flex, Heading, Text } from "@radix-ui/themes";
import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
  error: Error | null;
  componentStack: string | null;
};

export class ErrorBoundary extends Component<Props, State> {
  public state: State = { componentStack: null, error: null, hasError: false };

  public static getDerivedStateFromError(error: Error): State {
    return { componentStack: null, error, hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    this.setState({
      componentStack: info.componentStack ?? null,
      error,
    });
  }

  public render() {
    if (this.state.hasError) {
      return (
        <Flex align="center" justify="center" style={{ minHeight: "100vh", padding: "24px" }}>
          <Flex direction="column" gap="6" style={{ maxWidth: "600px", textAlign: "center" }}>
            <Heading size="9">Crap! 💩</Heading>
            <Text size="5" weight="medium">
              Even the best ICS4U students run into bugs.
            </Text>

            <Card style={{ borderColor: "var(--red-6)", padding: "24px", textAlign: "left" }}>
              <Flex direction="column" gap="4">
                <Box>
                  <Text color="red" weight="bold">
                    The Culprit:
                  </Text>
                  <Text as="p" size="2" style={{ fontFamily: "monospace", marginTop: "4px" }}>
                    {this.state.error?.message}
                  </Text>
                </Box>

                <Box>
                  <Text color="red" weight="bold">
                    The Trail:
                  </Text>
                  <Code
                    style={{
                      display: "block",
                      fontSize: "12px",
                      marginTop: "8px",
                      overflowX: "auto",
                      padding: "16px",
                    }}
                  >
                    {this.state.componentStack || "No stack trace available."}
                  </Code>
                </Box>
              </Flex>
            </Card>

            <Text color="gray" size="2" style={{ fontStyle: "italic" }}>
              Take a deep breath, debug your logic and try again! You've got this. 🚀
            </Text>
          </Flex>
        </Flex>
      );
    }

    return this.props.children;
  }
}
