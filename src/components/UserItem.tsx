"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { deleteUser, updateUser } from "@/app/actions";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Trash2, Edit } from "lucide-react";

interface User {
    id: number;
    name: string | null;
    email: string;
    createdAt: Date | string;
}

export function UserItem({ user }: { user: User }) {
    const [isOpen, setIsOpen] = useState(false);

    // 删除操作
    const handleDelete = async () => {
        if (confirm("确定要删除此用户吗？")) {
            await deleteUser(user.id);
        }
    };

    return (
        <div className="py-3 flex justify-between items-center group">
            <div>
                <div className="font-medium">{user.name}</div>
                <div className="text-sm text-zinc-500">{user.email}</div>
            </div>

            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                {/* 编辑按钮 & 弹窗 */}
                <Dialog open={isOpen} onOpenChange={setIsOpen}>
                    <DialogTrigger asChild>
                        <Button variant="outline" size="icon">
                            <Edit className="h-4 w-4" />
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>编辑用户信息</DialogTitle>
                        </DialogHeader>
                        <form
                            action={async (formData) => {
                                const result = await updateUser(user.id, formData);
                                if (result.success) {
                                    setIsOpen(false);
                                } else {
                                    alert(result.error);
                                }
                            }}
                            className="space-y-4"
                        >
                            <div className="space-y-1">
                                <label className="text-sm font-medium">姓名</label>
                                <Input name="name" defaultValue={user.name || ""} required />
                            </div>
                            <div className="space-y-1">
                                <label className="text-sm font-medium">邮箱</label>
                                <Input name="email" type="email" defaultValue={user.email} required />
                            </div>
                            <DialogFooter>
                                <Button type="submit">保存修改</Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>

                {/* 删除按钮 */}
                <Button variant="destructive" size="icon" onClick={handleDelete}>
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
