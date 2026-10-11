import {
    CarouselPagination,
    CarouselPaginationContainer,
} from "@/ui/components/Carousel";

function Pagination() {
    return (
        <CarouselPaginationContainer bordered={true} className="border-dashed">
            <CarouselPagination />
        </CarouselPaginationContainer>
    );
}

export default Pagination;