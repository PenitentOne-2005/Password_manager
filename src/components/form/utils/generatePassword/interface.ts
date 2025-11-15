interface PasswordOptions {
  length: number;
  customMode: boolean;
  customChars: string;

  useLetters: boolean;
  useDigits: boolean;
  useSymbols: boolean;

  upper: boolean;
  lower: boolean;
}

export interface FuncProps {
  (options: PasswordOptions): string;
}
