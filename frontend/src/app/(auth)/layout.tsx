import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { getCurrentUser } from "@/backend/lib/auth-helpers";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (user) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--background)] px-4 py-12">
      <Link href="/" className="mb-8 inline-flex items-center gap-2.5">
        <Image
          src="/images/logo.svg"
          alt="The Meridian House"
          width={28}
          height={28}
          priority
        />
        <span className="font-editorial text-2xl font-semibold tracking-tight text-[var(--foreground)]">
          The Meridian House
        </span>
      </Link>
      <div className="w-full max-w-md rounded-lg border border-[var(--border)] bg-white p-8">
        {children}
      </div>
    </div>
  );
}
