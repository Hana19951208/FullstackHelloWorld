import { createUser, getUsers } from "./actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import { UserItem } from "@/components/UserItem";

export default async function Home() {
  const users = await getUsers();

  return (
    <div className="container mx-auto max-w-2xl p-8">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>添加新用户 (Next.js Server Actions)</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createUser} className="flex flex-col gap-4">
            <div className="space-y-1">
              <label className="text-sm font-medium">姓名</label>
              <Input name="name" placeholder="输入姓名" required />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">邮箱</label>
              <Input name="email" type="email" placeholder="输入邮箱" required />
            </div>
            <Button type="submit" className="w-full">提交到 MySQL</Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>用户列表 (CRUD 完整版)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {users.length === 0 ? (
              <p className="py-4 text-center text-zinc-500">暂无数据，请连接数据库并添加。</p>
            ) : (
              users.map((user) => (
                <UserItem key={user.id} user={user} />
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <div className="mt-8 p-4 bg-amber-50 border border-amber-200 rounded-lg text-sm text-amber-800">
        <strong>后端工程师提示：</strong>
        <p>1. 这个页面是一个 **Server Component**，它在服务器端获取数据。</p>
        <p>2. 表单提交使用的是 **Server Action**，无需编写繁细的 Controller 和 API 路由。</p>
        <p>3. 请确保本地 MySQL 已启动，且凭据正确。</p>
      </div>
    </div>
  );
}
