import { Skeleton } from "@/components/ui";

export function CertificationCardSkeleton() {
    return (
        <div className="flex h-full min-w-0 flex-col">
            <Skeleton className="aspect-[4/3] w-full rounded-xl border border-(--line) bg-(--glass-bg)" />

            <div className="flex min-w-0 flex-1 flex-col px-1 pt-3.5">
                <Skeleton className="tile-title h-[47px] w-4/5" />

                <div className="mb-1 mt-auto pt-2">
                    <Skeleton className="h-4 w-1/2" />
                </div>
            </div>
        </div>
    );
}

export function CertificationShowcaseSkeleton() {
    return (
        <div>
            <Skeleton className="mb-4 h-4 w-32" />

            <div className="-m-2 flex snap-x gap-7 overflow-x-auto p-2 pb-4">
                {[0, 1, 2].map((item) => (
                    <div
                        key={item}
                        className="flex min-w-0 snap-start flex-col gap-3.5"
                        style={{ flex: "0 0 min(13rem, 100%)" }}
                    >
                        <Skeleton className="aspect-[4/3] w-full rounded-xl border border-(--line) bg-(--glass-bg)" />
                        <Skeleton className="h-[47px] w-4/5" />
                        <Skeleton className="h-4 w-1/2" />
                    </div>
                ))}
            </div>

            <div className="mt-2 min-w-0">
                <Skeleton className="aspect-[4/3] w-full rounded-xl border border-(--line) bg-(--glass-bg)" />
                <Skeleton className="mt-6 h-8 w-2/3" />
                <Skeleton className="mt-3 h-6 w-full" />
            </div>
        </div>
    );
}
