import Link from "next/link";
import { SignInButton } from "./components/signin-button";
import { auth } from "./auth";
import { SignOutButton } from "./components/signout-button";

export default async function Home() {
  const session = await auth();
  return (
    <>
      <h1 className="text-3xl font-bold">My First Next.js Application</h1>
      <h3><Link href="./currentTime" className="text-blue-500 hover:underline">Current Time</Link></h3>
      {session?.user ? (
        <div className="mt-6 space-y-4">
          <p>ログイン中: {session.user.name}</p>
          <p>{session.user.email}</p>
          <SignOutButton />
        </div>
      ) : (
        <div className="mt-6">
          <SignInButton />
        </div>
      )}
    </>
  );
}
