import { Button, Flex, Text } from "@radix-ui/themes";

type PaginationProps = {
  page: number;
  maxPages: number;
  onClick: (page: number) => void;
};

export const Pagination = ({ page, maxPages, onClick }: PaginationProps) => {
  return (
    <Flex align="center" gap="3" justify="center">
      <Button disabled={page === 1} onClick={() => onClick(1)} size="2" variant="soft">
        First
      </Button>
      <Button disabled={page === 1} onClick={() => onClick(Math.max(page - 1, 1))} size="3" variant="solid">
        Prev
      </Button>
      <Text color="gray" style={{ minWidth: "60px", textAlign: "center" }} weight="medium">
        {page} / {maxPages}
      </Text>
      <Button disabled={page === maxPages} onClick={() => onClick(Math.min(page + 1, maxPages))} size="3" variant="solid">
        Next
      </Button>
      <Button disabled={page === maxPages} onClick={() => onClick(maxPages)} size="2" variant="soft">
        Last
      </Button>
    </Flex>
  );
};
