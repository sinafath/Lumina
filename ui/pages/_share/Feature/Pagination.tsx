import {
    CarouselPagination,
    CarouselPaginationBordered,
} from "@/ui/components/Carousel";

function Pagination() {
    return (
        <CarouselPaginationBordered className="border-dashed">
            <CarouselPagination />
        </CarouselPaginationBordered>
    );
}

export default Pagination;