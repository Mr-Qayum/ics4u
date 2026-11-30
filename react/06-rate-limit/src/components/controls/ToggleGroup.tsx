import { SegmentedControl } from "@radix-ui/themes";

type ToggleGroupProps = {
  value: string;
  options: Array<{
    value: string;
    label: string;
  }>;
  onChange: (value: string) => void;
};

export const ToggleGroup = ({ value, options, onChange }: ToggleGroupProps) => {
  return (
    <SegmentedControl.Root onValueChange={onChange} value={value}>
      {options.map((option) => (
        <SegmentedControl.Item key={option.value} value={option.value}>
          {option.label}
        </SegmentedControl.Item>
      ))}
    </SegmentedControl.Root>
  );
};
