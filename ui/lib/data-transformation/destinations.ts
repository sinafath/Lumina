import { listDestinationRegions, listDestinationsFilter } from "@/database/repositories";


function destinationsFilterTransformation({
    cities,
    totalItems,
    experienceCountByCity,
    page,
    pageSize,
}: Awaited<ReturnType<typeof listDestinationsFilter>>) {
    const totalPages = Math.ceil(totalItems / pageSize)
    return {
        destinations: cities.map(({ id, locationRecords, regionMemberships, translations: [{ name }] }) => {
            const [coverImage] = locationRecords.flatMap(({ experiences }) =>
                experiences.map(({ coverImage }) => coverImage).filter(Boolean)
            );
            return {
                id,
                name,
                regions: regionMemberships.map(({ region: { slug, translations: [{ name }] } }) => ({
                    slug,
                    name,
                })),
                experienceCount: experienceCountByCity.get(id) ?? 0,
                coverImage,
            }
        }),
        pagination: {
            page,
            pageSize,
            totalItems,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        },
    }
}

function destinationRegionsTransformation(regions: Awaited<ReturnType<typeof listDestinationRegions>> ) {
    return regions.flatMap(({ translations: [{ name }], slug }) => [{ slug, name }])
}

export { destinationsFilterTransformation, destinationRegionsTransformation }
export default destinationsFilterTransformation
