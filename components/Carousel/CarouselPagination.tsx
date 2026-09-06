  function CarouselPagination() {
    return (
        <div className={`flex justify-center gap-1  p-3`}>
            {[0, 1, 2, 3].map((dot) => <span key={dot} className="h-2.5 w-2.5 rounded-full border border-[#AAA]" />)}
        </div>
    );
}

export default CarouselPagination