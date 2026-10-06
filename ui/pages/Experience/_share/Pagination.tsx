import {
    CarouselPagination,
    CarouselPaginationBordered,
} from "@/components/Carousel";

function Pagination() {
    return (
        <CarouselPaginationBordered className="border-solid">
            <CarouselPagination />
        </CarouselPaginationBordered>
    );
}

export default Pagination;