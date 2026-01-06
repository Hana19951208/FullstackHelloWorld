"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createUser(formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    if (!name || !email) {
        return { error: "Name and Email are required" };
    }

    try {
        await prisma.user.create({
            data: {
                name,
                email,
            },
        });
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to create user:", error);
        return { error: "Failed to create user. Maybe email already exists?" };
    }
}

export async function getUsers() {
    return await prisma.user.findMany({
        orderBy: { createdAt: "desc" },
    });
}

export async function deleteUser(id: number) {
    try {
        await prisma.user.delete({
            where: { id },
        });
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete user:", error);
        return { error: "Failed to delete user." };
    }
}

export async function updateUser(id: number, formData: FormData) {
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;

    try {
        await prisma.user.update({
            where: { id },
            data: { name, email },
        });
        revalidatePath("/");
        return { success: true };
    } catch (error) {
        console.error("Failed to update user:", error);
        return { error: "Failed to update user. Email might already exist." };
    }
}
