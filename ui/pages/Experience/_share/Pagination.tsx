import {
    CarouselPagination,
    CarouselPaginationBordered,
} from "@/ui/components/Carousel";

function Pagination() {
    return (
        <CarouselPaginationBordered className="border-solid">
            <CarouselPagination />
        </CarouselPaginationBordered>
    );
}

export default Pagination;