import type { Entry } from "../../types";

export interface ListItemsProps {
  filtered: Entry[];
  handleDelete: (id: string) => void;
  handleCopy: (text: string) => void;
}
