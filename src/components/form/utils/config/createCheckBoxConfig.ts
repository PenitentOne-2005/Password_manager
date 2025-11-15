import type { FormOptions } from "./interface";

const createCheckBoxConfig = (options: FormOptions) => {
  return [
    {
      key: "customMode",
      label: "Кастомный набор символов",
      hidden: false,
    },
    {
      key: "useLetters",
      label: "Буквы",
      hidden: options.customMode,
    },
    {
      key: "upper",
      label: "Верхний регистр",
      hidden: options.customMode || !options.useLetters,
    },
    {
      key: "lower",
      label: "Нижний регистр",
      hidden: options.customMode || !options.useLetters,
    },
    {
      key: "useDigits",
      label: "Цифры",
      hidden: options.customMode,
    },
    {
      key: "useSymbols",
      label: "Спецсимволы",
      hidden: options.customMode,
    },
  ] as const;
};

export default createCheckBoxConfig;
