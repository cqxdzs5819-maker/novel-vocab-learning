"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { chapters } from "@/lib/chapters";
import StoryText from "@/components/StoryText";
import WordCard from "@/components/WordCard";
import { VocabWord } from "@/lib/types";

export default function ChapterPage() {
  const params = useParams();
  const chapter = chapters.find((c) => c.id === params.id);
  const [mode, setMode] = useState<"learn" | "test">("learn");
  const [selectedWord, setSelectedWord] = useState<VocabWord | null>(null);

  if (!chapter) {
    return <div className="min-h-screen flex items-center justify-center">章节未找到</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">{chapter.title}</h1>
            <div className="flex gap-2">
              <button
                onClick={() => setMode("learn")}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  mode === "learn"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                学习模式
              </button>
              <button
                onClick={() => setMode("test")}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  mode === "test"
                    ? "bg-green-600 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                测试模式
              </button>
            </div>
          </div>

          <div className="prose max-w-none">
            {chapter.paragraphs.map((para, idx) => (
              <StoryText
                key={idx}
                text={para.text}
                mode={mode}
                onWordClick={setSelectedWord}
                vocabulary={chapter.vocabulary}
              />
            ))}
          </div>

          <div className="mt-8 pt-6 border-t flex justify-between">
            <Link href="/chapters" className="text-blue-600 hover:underline">
              ← 返回章节列表
            </Link>
            <Link
              href={`/chapters/${chapter.id}/vocabulary`}
              className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
            >
              查看单词表
            </Link>
          </div>
        </div>
      </div>

      <WordCard word={selectedWord} onClose={() => setSelectedWord(null)} />
    </div>
  );
}
