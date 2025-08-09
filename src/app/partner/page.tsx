export default function PartnerCockpit() {
  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <main className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="text-4xl font-bold">分销伙伴驾驶舱</h1>
        <p className="mt-2 text-gray-400">在这里，获取您的专属分销链接，并追踪您的业绩。</p>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Panel: Get Links */}
          <div className="rounded-lg bg-gray-800 p-6">
            <h3 className="text-xl font-semibold">一键获取分销物料</h3>
            <div className="mt-4">
              <input 
                type="text" 
                placeholder="搜索AI劳动力或解决方案..." 
                className="w-full rounded-lg bg-gray-700 px-4 py-2"
              />
            </div>
            <div className="mt-4 space-y-4">
                <div className="rounded-lg bg-gray-900 p-4 flex items-center justify-between">
                    <div>
                        <h4 className="font-semibold">智能引导与用户画像引擎</h4>
                        <p className="text-sm text-gray-400">$99/月 - 20% 佣金</p>
                    </div>
                    <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold transition hover:bg-blue-700">生成链接</button>
                </div>
                <div className="rounded-lg bg-gray-900 p-4 flex items-center justify-between">
                    <div>
                        <h4 className="font-semibold">A/B测试自动化平台</h4>
                        <p className="text-sm text-gray-400">$149/月 - 25% 佣金</p>
                    </div>
                    <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold transition hover:bg-blue-700">生成链接</button>
                </div>
            </div>
          </div>

          {/* Right Panel: Performance */}
          <div className="rounded-lg bg-gray-800 p-6">
            <h3 className="text-xl font-semibold">我的分销业绩</h3>
            <div className="mt-4 grid grid-cols-2 gap-4">
                 <div className="rounded-lg bg-gray-900 p-4">
                    <h4 className="text-sm text-gray-400">总点击量</h4>
                    <p className="text-2xl font-bold">123,456</p>
                 </div>
                 <div className="rounded-lg bg-gray-900 p-4">
                    <h4 className="text-sm text-gray-400">总转化数</h4>
                    <p className="text-2xl font-bold">1,234</p>
                 </div>
                 <div className="rounded-lg bg-gray-900 p-4 col-span-2">
                    <h4 className="text-sm text-gray-400">总佣金收入</h4>
                    <p className="text-2xl font-bold text-green-400">$2,345.67</p>
                 </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}