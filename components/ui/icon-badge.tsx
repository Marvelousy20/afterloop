import type { LucideIcon } from "lucide-react";

const tones = {
  violet: "bg-lilac text-violet",
  coral: "bg-[#f8e4dc] text-[#b85b45]",
  ink: "bg-[#eceaf1] text-ink",
  ok: "bg-[#def3e8] text-ok",
} as const;

export function IconBadge({
  icon: Icon,
  tone = "violet",
}: {
  icon: LucideIcon;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${tones[tone]}`}
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </span>
  );
}
