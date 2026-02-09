export type Question = {
  id: number;
  hexKey: string;
  image: string;
  question: string;
  options: string[];
  correctAnswer: string;
};

export type HexImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className: string;
  key: string;
};
