import { memo, type FC } from "react";
import type { ListItemsProps } from "./interface";

const ListItems: FC<ListItemsProps> = memo(
  ({ filtered, handleDelete, handleCopy }) => {
    return (
      <ul>
        {filtered.map((e) => (
          <li key={e.id}>
            <div>
              <p>{e.service}</p>
            </div>
            <div>
              <button onClick={() => handleCopy(e.password)}>Копировать</button>
              <button onClick={() => handleDelete(e.id)}>Удалить</button>
            </div>
          </li>
        ))}
      </ul>
    );
  }
);

export default ListItems;
