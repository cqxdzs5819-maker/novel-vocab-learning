import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            看小说，记单词
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            在沉浸式故事中轻松掌握雅思/考研英语词汇
          </p>
          <Link
            href="/chapters"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg text-lg font-semibold hover:bg-blue-700 transition"
          >
            开始学习
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">📖</div>
            <h3 className="text-xl font-semibold mb-2">沉浸式学习</h3>
            <p className="text-gray-600">在精彩故事中自然接触单词，记忆更深刻</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">🔄</div>
            <h3 className="text-xl font-semibold mb-2">双模式切换</h3>
            <p className="text-gray-600">学习模式+测试模式，形成完整学习闭环</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-3xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">进度追踪</h3>
            <p className="text-gray-600">实时记录学习进度，见证词汇量增长</p>
          </div>
        </div>
      </div>
    </main>
  );
}
