import React from 'react'
import Header from "@/components/Header";
import { auth } from "@/lib/better-auth/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

const Layout = async ({ children }: { children: React.ReactNode }) => {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user) redirect('/sign-in');

    const user = {
        id: session.user.id,
        name: session.user.name,
        email: session.user.email,
    }

    return (
        <main className="min-h-screen bg-neutral-950 text-gray-300 antialiased selection:bg-indigo-500/30">
            <Header user={user} />
            {/* Changed from 'container' to a wider wrapper for dashboard feel */}
            <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </div>
        </main>
    )
}
export default Layout