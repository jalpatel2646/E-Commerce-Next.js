import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";
import NavbarNavLinks from "./NavbarNavLinks";
import NavbarActions from "./NavbarActions";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--background)]">
      <Container>
        <div className="relative flex h-16 items-center justify-between gap-4">
          <Link href="/" className="inline-flex items-center gap-2.5 shrink-0">
            <Image
              src="/images/logo.svg"
              alt="The Meridian House"
              width={28}
              height={28}
              priority
            />
            <span className="font-editorial text-xl font-semibold tracking-tight text-[var(--foreground)]">
              The Meridian House
            </span>
          </Link>

          <NavbarNavLinks />

          <NavbarActions />
        </div>
      </Container>
    </header>
  );
}
