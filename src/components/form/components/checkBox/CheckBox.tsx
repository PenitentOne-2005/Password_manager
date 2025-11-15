import { memo, type FC } from "react";
import type { CheckBoxProps } from "./interface";

const CheckBox: FC<CheckBoxProps> = memo(({ label, checked, onChange }) => (
  <label style={{ display: "block", margin: "4px 0" }}>
    <input
      type="checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
    />{" "}
    {label}
  </label>
));

export default CheckBox;
