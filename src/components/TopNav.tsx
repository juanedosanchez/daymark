import { SITE_NAME } from "@/data/config";

export default function TopNav() {
  return (
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
      <div className="flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/daymark-mark.png"
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 object-contain"
        />
        <span className="font-serif-display text-xl font-semibold tracking-tight">
          {SITE_NAME}
        </span>
      </div>
    </nav>
  );
}
