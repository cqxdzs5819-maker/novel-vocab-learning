"use client";

import { VocabWord } from "@/lib/types";

interface WordCardProps {
  word: VocabWord | null;
  onClose: () => void;
}

export default function WordCard({ word, onClose }: WordCardProps) {
  if (!word) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-xl p-6 max-w-sm w-full mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-2xl font-bold text-blue-600">{word.word}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl">✕</button>
        </div>
        <p className="text-gray-500 mb-2">{word.phonetic}</p>
        <p className="text-xl text-gray-900 mb-4">{word.meaning}</p>
        <div className="bg-gray-50 p-3 rounded-lg">
          <p className="text-sm text-gray-500 mb-1">原文例句</p>
          <p className="text-gray-700">{word.context}</p>
        </div>
      </div>
    </div>
  );
}
