type Length<T extends readonly any[]> = T extends { length: infer RLength }
  ? RLength
  : never;
