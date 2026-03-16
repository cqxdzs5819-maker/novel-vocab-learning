"use client";

import { useState } from "react";
import { VocabWord } from "@/lib/types";

interface StoryTextProps {
  text: string;
  mode: "learn" | "test";
  onWordClick: (word: VocabWord) => void;
  vocabulary: VocabWord[];
}

export default function StoryText({ text, mode, onWordClick, vocabulary }: StoryTextProps) {
  const parts = text.split(/(\{[^}]+\})/g);

  return (
    <p className="text-lg leading-relaxed mb-6">
      {parts.map((part, idx) => {
        const match = part.match(/\{([^|]+)\|([^}]+)\}/);
        if (match) {
          const [, word, meaning] = match;
          const vocabItem = vocabulary.find(v => v.word.toLowerCase() === word.toLowerCase());
          
          return (
            <span
              key={idx}
              className="text-blue-600 font-medium cursor-pointer hover:bg-blue-50 px-1 rounded"
              onClick={() => vocabItem && onWordClick(vocabItem)}
            >
              {word}
              {mode === "learn" && (
                <span className="text-gray-600 font-normal">（{meaning}）</span>
              )}
            </span>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </p>
  );
}
