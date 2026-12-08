import { Container, Flex, Section } from "@radix-ui/themes";
import type { ReactNode } from "react";
import { Outlet } from "react-router-dom";

type MainLayoutProps = {
  children: ReactNode;
};

export const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <Container maxWidth="1300px">
      <Flex align="center" asChild justify="between" px="5" py="4" style={{ borderBottom: "1px solid var(--gray-6)" }}>
        <header>{children}</header>
      </Flex>
      <Container asChild size="4">
        <main>
          <Section size="1">
            <Flex direction="column" gap="5">
              <Outlet />
            </Flex>
          </Section>
        </main>
      </Container>
    </Container>
  );
};
