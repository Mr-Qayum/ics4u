import { TextField } from "@radix-ui/themes";
import type { ChangeEvent } from "react";
import { LuSearch } from "react-icons/lu";
import { ICON_SIZE } from "../../constants";

type SearchBarProps = {
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export const SearchBar = ({ value, onChange }: SearchBarProps) => {
  return (
    <TextField.Root onChange={onChange} placeholder="Search movies..." value={value}>
      <TextField.Slot>
        <LuSearch size={ICON_SIZE} />
      </TextField.Slot>
    </TextField.Root>
  );
};
