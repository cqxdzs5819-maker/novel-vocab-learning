"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { chapters } from "@/lib/chapters";
import { useState } from "react";

export default function VocabularyPage() {
  const params = useParams();
  const chapter = chapters.find((c) => c.id === params.id);
  const [mastered, setMastered] = useState<Set<string>>(new Set());

  if (!chapter) {
    return <div className="min-h-screen flex items-center justify-center">章节未找到</div>;
  }

  const toggleMastered = (word: string) => {
    setMastered((prev) => {
      const next = new Set(prev);
      if (next.has(word)) {
        next.delete(word);
      } else {
        next.add(word);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">单词表</h1>
          <p className="text-gray-600 mb-6">
            Chapter {chapter.order}: {chapter.title} · 共 {chapter.vocabulary.length} 个单词 · 已掌握 {mastered.size} 个
          </p>

          <div className="space-y-3">
            {chapter.vocabulary.map((vocab) => (
              <div
                key={vocab.word}
                className={`p-4 rounded-lg border transition ${
                  mastered.has(vocab.word)
                    ? "bg-green-50 border-green-200"
                    : "bg-white border-gray-200"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-lg font-semibold text-blue-600">{vocab.word}</span>
                      <span className="text-sm text-gray-400">{vocab.phonetic}</span>
                    </div>
                    <p className="text-gray-900 mb-1">{vocab.meaning}</p>
                    <p className="text-sm text-gray-500">"{vocab.context}"</p>
                  </div>
                  <button
                    onClick={() => toggleMastered(vocab.word)}
                    className={`ml-4 px-3 py-1 rounded-full text-sm font-medium transition ${
                      mastered.has(vocab.word)
                        ? "bg-green-500 text-white"
                        : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                    }`}
                  >
                    {mastered.has(vocab.word) ? "✓ 已掌握" : "标记掌握"}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t flex justify-between">
            <Link href={`/chapters/${chapter.id}`} className="text-blue-600 hover:underline">
              ← 返回阅读
            </Link>
            <Link href="/chapters" className="text-blue-600 hover:underline">
              章节列表 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
