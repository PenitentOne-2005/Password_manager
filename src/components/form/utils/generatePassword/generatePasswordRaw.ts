import type { FuncProps } from "./interface";

const generatePasswordRaw: FuncProps = (options) => {
  const {
    length,
    customMode,
    customChars,
    useLetters,
    useDigits,
    useSymbols,
    upper,
    lower,
  } = options;

  let chars = "";

  if (customMode && customChars.trim()) {
    chars = customChars;
  } else {
    if (useLetters) {
      if (lower) chars += "abcdefghijklmnopqrstuvwxyz";
      if (upper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    }
    if (useDigits) chars += "0123456789";
    if (useSymbols) chars += "!@#$%^&*()_+-=[]{};:,.<>?";
  }

  if (!chars) return "";

  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }

  return result;
};

export default generatePasswordRaw;
