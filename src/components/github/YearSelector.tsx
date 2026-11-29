import type {
    ContributionPeriod,
    ContributionPeriodId,
} from "./types";

type YearSelectorProps = {
    periods: ContributionPeriod[];
    selectedPeriod: ContributionPeriodId;
    onPeriodChange: (
        periodId: ContributionPeriodId,
    ) => void;
};

export function YearSelector({
    periods,
    selectedPeriod,
    onPeriodChange,
}: YearSelectorProps) {
    return (
        <div
            className="
                flex
                flex-nowrap
                items-center
                gap-1.5
                overflow-x-auto
                pb-1
                sm:flex-wrap
                sm:gap-2
                sm:overflow-visible
                sm:pb-0
            "
        >
            {periods.map((period) => {
                const isSelected =
                    selectedPeriod === period.id;

                return (
                    <button
                        key={period.id}
                        type="button"
                        onClick={() =>
                            onPeriodChange(period.id)
                        }
                        className={`
                            rounded-full
                            border
                            min-h-11
                            shrink-0
                            px-3.5
                            py-1.5
                            font-mono
                            text-[11px]
                            max-sm:px-2.5
                            max-sm:text-[10px]
                            backdrop-blur-md
                            backdrop-saturate-140
                            transition-colors
                            duration-150

                            ${
                                isSelected
                                    ? `
                                        border-(--viridian)
                                        bg-(--viridian)
                                        text-white
                                    `
                                    : `
                                        border-(--glass-border)
                                        bg-(--glass-bg)
                                        text-(--graphite)
                                        hover:border-(--accent-strong)
                                        hover:text-(--accent-strong)
                                    `
                            }
                        `}
                    >
                        {period.label}
                    </button>
                );
            })}
        </div>
    );
}