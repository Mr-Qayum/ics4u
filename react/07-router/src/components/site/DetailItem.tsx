import { Box, Text } from "@radix-ui/themes";

type DetailItemProps = {
  label: string;
  value: string | number;
};

export const DetailItem = ({ label, value }: DetailItemProps) => {
  return (
    <Box
      style={{
        backgroundColor: "var(--gray-3)",
        borderRadius: "var(--radius-3)",
        padding: "12px",
      }}
    >
      <Text color="gray" size="1" style={{ display: "block" }} weight="medium">
        {label}
      </Text>
      <Text size="2" weight="bold">
        {value}
      </Text>
    </Box>
  );
};
