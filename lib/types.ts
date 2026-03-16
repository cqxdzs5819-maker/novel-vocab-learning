export interface VocabWord {
  word: string;
  phonetic: string;
  meaning: string;
  context: string;
}

export interface Paragraph {
  text: string;
}

export interface Chapter {
  id: string;
  title: string;
  order: number;
  isFree: boolean;
  wordCount: number;
  paragraphs: Paragraph[];
  vocabulary: VocabWord[];
}
