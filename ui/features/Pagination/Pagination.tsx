import {
    CarouselPagination,
    CarouselPaginationContainer,
} from "@/ui/components/Carousel";

function Pagination({dashed = false}: {dashed?: boolean}) {
    return (
        <CarouselPaginationContainer bordered={true} className={dashed ? "border-dashed" : ""} >
            <CarouselPagination />
        </CarouselPaginationContainer>
    );
}

export default Pagination;