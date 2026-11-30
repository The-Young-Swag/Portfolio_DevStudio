import type { LucideIcon } from "lucide-react";

type StatItemProps = {
    label: string;
    value: string;
    suffix?: string;
    icon: LucideIcon;
};

export function StatItem({
    label,
    value,
    suffix,
    icon: Icon,
}: StatItemProps) {
    const isCoffeeStat = label === "Coffees Consumed";

    return (
        <div
            className="
                group
                px-4
                py-5
                max-sm:px-2
                max-sm:py-3
                sm:px-4
            "
        >
            <p
                className="
                    flex
                    items-center
                    gap-1.5
                    font-mono
                    text-[12px]
                    uppercase
                    tracking-[0.08em]
                    text-(--graphite)
                    transition-colors
                    duration-150
                    group-hover:text-(--accent-strong)
                    max-sm:gap-1
                    max-sm:text-[9px]
                    max-sm:tracking-[0.02em]
                "
            >
                <Icon
                    size={15}
                    strokeWidth={1.8}
                    className="
                        shrink-0
                        text-(--graphite)
                        transition-colors
                        duration-150
                        group-hover:text-(--accent-strong)
                        max-sm:h-3
                        max-sm:w-3
                    "
                />

                <span className="min-w-0 truncate">{label}</span>
            </p>

            <p
                className={`
                    mt-2
                    flex
                    items-baseline
                    gap-2
                    font-display
                    text-[25px]
                    leading-none
                    sm:text-[27px]
                    transition-colors
                    duration-150
                    max-sm:mt-1.5
                    max-sm:flex-wrap
                    max-sm:gap-1
                    max-sm:text-[15px]
                    ${
                        isCoffeeStat
                            ? "text-(--accent-strong) group-hover:text-(--ink)"
                            : "text-(--ink)"
                    }
                `}
            >
                <span className="min-w-0 max-sm:line-clamp-2 sm:truncate">{value}</span>

                {suffix && (
                    <span
                        className="
                            shrink-0
                            text-[19px]
                            font-normal
                            text-(--accent-strong)
                            max-sm:text-[11px]
                        "
                    >
                        {suffix}
                    </span>
                )}
            </p>
        </div>
    );
}
