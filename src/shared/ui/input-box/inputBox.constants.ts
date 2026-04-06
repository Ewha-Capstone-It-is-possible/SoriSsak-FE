import type { InputBoxState } from "./inputBox.types";

export const INPUT_BOX_PLACEHOLDER_COLOR = "#BFBFBF";
export const INPUT_BOX_ACTIVE_COLOR = "#FFDE02";
export const INPUT_BOX_ERROR_COLOR = "#FE4E39";

export const INPUT_BOX_BORDER_CLASSNAME: Record<InputBoxState, string> = {
  default: "border-black_1",
  focused: "border-yellow_3",
  error: "border-error",
};
