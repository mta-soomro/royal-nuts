import Link from "next/link";
import Image from "next/image";

export default function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" aria-label="Royal Nuts home" className="inline-flex shrink-0 items-center gap-2.5">
      <Image src="/brand/royal-nuts-logo.png" alt="" width={775} height={805}
        sizes={footer ? "128px" : "(max-width: 639px) 44px, 48px"}
        className={footer ? "h-auto w-32 rounded-md" : "h-auto w-11 rounded-md sm:w-12"} />
      {!footer && <span className="whitespace-nowrap font-serif text-lg font-semibold leading-none text-navy sm:text-xl">Royal Nuts</span>}
    </Link>
  );
}
