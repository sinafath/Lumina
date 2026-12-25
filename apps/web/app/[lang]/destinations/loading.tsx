import { Section } from "@/web/ui/pages/Checkout";
import ResultCardSkeleton from "@/web/ui/features/Skeleton/ResultCardSkeleton";
import LoadingWrapper from "@/web/ui/features/Skeleton/LoadingWrapper";
import PaginationSkeleton from "@/web/ui/features/Skeleton/PaginationSkeleton";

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
