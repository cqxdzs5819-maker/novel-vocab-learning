import Link from "next/link";
import { chapters } from "@/lib/chapters";

export default function ChaptersPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">章节列表</h1>
        <div className="space-y-4">
          {chapters.map((chapter) => (
            <Link
              key={chapter.id}
              href={`/chapters/${chapter.id}`}
              className="block bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Chapter {chapter.order}: {chapter.title}
                  </h2>
                  <p className="text-gray-600">
                    {chapter.wordCount} 个单词
                  </p>
                </div>
                {chapter.isFree && (
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                    免费
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
