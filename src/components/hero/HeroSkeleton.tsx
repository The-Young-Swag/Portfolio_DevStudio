import { Skeleton } from "@/components/ui";

export function HeroInfoSkeleton() {
    return (
        <div className="min-w-0 pt-1">
            <div className="mb-4 flex items-center gap-1.5">
                <Skeleton className="h-1.5 w-1.5 rounded-full" />
                <Skeleton className="h-4 w-40 max-w-full" />
            </div>

            <div className="space-y-1">
                <Skeleton className="h-[47px] w-full rounded-xl md:h-[59px]" />
                <Skeleton className="h-[47px] w-2/3 rounded-xl md:h-[59px] sm:hidden" />
            </div>

            <div className="mt-7 max-w-130 space-y-2">
                {[0, 1, 2].map((line) => (
                    <Skeleton key={line} className="h-6 w-full" />
                ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                {[0, 1, 2, 3].map((link) => (
                    <Skeleton key={link} className="h-11 w-20" />
                ))}
            </div>
        </div>
    );
}

export function HeroStatsSkeleton({ count = 2 }: { count?: number }) {
    return (
        <div
            className="grid"
            style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
        >
            {Array.from({ length: count }, (_, stat) => (
                <div
                    key={stat}
                    className={`px-4 py-5 max-sm:px-2 max-sm:py-3 sm:px-4 ${
                        stat < count - 1 ? "border-r hairline" : ""
                    }`}
                >
                    <Skeleton className="h-4 w-20 max-w-full max-sm:h-3" />
                    <Skeleton className="mt-2 h-6 w-12 max-sm:mt-1.5 max-sm:h-5" />
                </div>
            ))}
        </div>
    );
}

export function AlsoTrueSkeleton() {
    return (
        <div className="border-t hairline px-1 py-5 sm:py-6">
            <Skeleton className="mb-3 h-4 w-20" />

            <div className="flex flex-wrap gap-2.5">
                {["w-40", "w-48", "w-36"].map((width, pill) => (
                    <Skeleton
                        key={pill}
                        className={`h-8 max-w-full rounded-xl border border-(--glass-border) bg-(--glass-bg) ${width}`}
                    />
                ))}
            </div>
        </div>
    );
}
