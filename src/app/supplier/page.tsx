import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";

export default function SupplierCockpit() {
  return (
    <div className="min-h-screen bg-[#111827] text-white">
      <main className="mx-auto max-w-7xl px-4 py-12">
        <h1 className="text-4xl font-bold">AI供应商驾驶舱</h1>
        <p className="mt-2 text-gray-400">在这里，管理您的AI劳动力，并追踪您的收入。</p>

        <Tabs defaultValue="overview" className="mt-8">
          <TabsList>
            <TabsTrigger value="overview">概览</TabsTrigger>
            <TabsTrigger value="workforce">我的AI劳动力</TabsTrigger>
            <TabsTrigger value="earnings">收入与结算</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="rounded-lg bg-gray-800 p-6">
                <h3 className="text-sm font-medium text-gray-400">总收入</h3>
                <p className="text-3xl font-bold">$12,345.67</p>
              </div>
              <div className="rounded-lg bg-gray-800 p-6">
                <h3 className="text-sm font-medium text-gray-400">总下载量</h3>
                <p className="text-3xl font-bold">8,910</p>
              </div>
              <div className="rounded-lg bg-gray-800 p-6">
                <h3 className="text-sm font-medium text-gray-400">本月新增</h3>
                <p className="text-3xl font-bold">+ $1,234.56</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="workforce" className="mt-4">
            <div className="rounded-lg bg-gray-800 p-6">
              <h3 className="text-lg font-semibold">我发布的AI劳动力</h3>
              <table className="mt-4 w-full text-left">
                <thead>
                  <tr>
                    <th className="p-2">产品名称</th>
                    <th className="p-2">状态</th>
                    <th className="p-2">价格</th>
                    <th className="p-2">操作</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2">智能引导与用户画像引擎</td>
                    <td className="p-2 text-green-400">已发布</td>
                    <td className="p-2">$99/月</td>
                    <td className="p-2"><a href="#" className="text-blue-400">编辑</a></td>
                  </tr>
                  <tr>
                    <td className="p-2">A/B测试自动化平台</td>
                    <td className="p-2 text-yellow-400">审核中</td>
                    <td className="p-2">$149/月</td>
                    <td className="p-2"><a href="#" className="text-blue-400">编辑</a></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TabsContent>

          <TabsContent value="earnings" className="mt-4">
             <div className="rounded-lg bg-gray-800 p-6">
              <h3 className="text-lg font-semibold">我的收入与结算</h3>
               <table className="mt-4 w-full text-left">
                <thead>
                  <tr>
                    <th className="p-2">日期</th>
                    <th className="p-2">描述</th>
                    <th className="p-2">金额</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-2">2025-08-01</td>
                    <td className="p-2">智能引导与用户画像引擎 - 订阅收入</td>
                    <td className="p-2 text-green-400">+ $99.00</td>
                  </tr>
                  <tr>
                    <td className="p-2">2025-07-15</td>
                    <td className="p-2">提现</td>
                    <td className="p-2 text-red-400">- $500.00</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}