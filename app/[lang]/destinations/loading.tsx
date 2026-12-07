import { Section } from "@/ui/sections/Checkout";
import ResultCardSkeleton from "@/ui/features/Skeleton/ResultCardSkeleton";
import LoadingWrapper from "@/ui/features/Skeleton/LoadingWrapper";
import PaginationSkeleton from "@/ui/features/Skeleton/PaginationSkeleton";

const resultPlaceholders = Array.from({ length: 10 });

export default function Loading() {
    return (
        <Section>
            <LoadingWrapper
            >
                {resultPlaceholders.map((_, index) => (
                    <ResultCardSkeleton key={index} />
                ))}
            </LoadingWrapper>
            <PaginationSkeleton />
        </Section>
    );
}
