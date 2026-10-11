import {
    CarouselPagination,
    CarouselPaginationContainer,
} from "@/ui/components/Carousel";

function Pagination() {
    return (
        <CarouselPaginationContainer bordered={true}>
            <CarouselPagination />
        </CarouselPaginationContainer>
    );
}

export default Pagination;