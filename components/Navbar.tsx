import React from 'react'
import Link from "next/link";
import Image from "next/image";
import { auth, signIn, signOut } from "@/auth";
import { BadgePlus, LogOut } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default async function Navbar () {
    const session = await auth();
    console.log(session);
    return (
        <header className="px-5 py-3 text-center bg-black shadow-[0_1px_7px_0_rgb(255_255_255_/_0.5)]">
            <nav className="flex flex-wrap items-center justify-between">
                <Link href="/">
                    <Image src="/logo.png" alt="logo" width={136} height={20} />
                </Link>
                <div className="flex items-center gap-5 text-white">
                    {session && session.user ? (
                        <>
                            <Link href="/startup/create">
                                <span className="max-sm:hidden hover:text-pink-300">Create</span>
                                <BadgePlus className="size-6 sm:hidden -mt-1" />
                            </Link>
                            <form action={async () => {
                                "use server";
                                await signOut({redirectTo: "/"});
                            }}>
                                <button type="submit" className="cursor-pointer">
                                    <span className="max-sm:hidden hover:text-red-600">Logout</span>
                                    <LogOut className="mt-1 size-6 sm:hidden text-red-500" />
                                </button>
                            </form>
                            <Link href={`/user/${session.id}`} className="hover:text-yellow-400">
                                <Avatar className="size-10 sm:hidden">
                                    <AvatarImage
                                        src={session?.user?.image || ""}
                                        alt={session?.user?.name || ""}
                                    />
                                    <AvatarFallback>AV</AvatarFallback>
                                </Avatar>
                                <span  className="max-sm:hidden">{session.user.name}</span>
                            </Link>
                        </>
                    ) : (
                        <form action={async () => {
                            "use server";
                            await signIn("github");
                        }}>
                            <button type="submit" className="hover:text-blue-600">
                                <span>Login</span>
                            </button>
                        </form>
                    )}
                </div>
            </nav>
        </header>
    )
}