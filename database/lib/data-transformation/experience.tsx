import { getExperiencePageDataBySlug, getLatestExperiences, getSimilarExperiencesByCategory } from "@/database/repositories"

type experiencePageTransformation = Awaited<ReturnType<typeof getExperiencePageDataBySlug>>
type review = {
    [K in keyof Omit<
        NonNullable<experiencePageTransformation>["reviews"][number],
        "user"
    >]: Omit<
        NonNullable<experiencePageTransformation>["reviews"][number],
        "user"
    >[K]
} & {
    user: {
        profile: {
            firstName: string
            lastName: string
        }
    }
}
function experiencePageTransformation(
    experience: experiencePageTransformation,
) {
    if (!experience) return null

    const {
        reviews,
        location: { translations: [translation] },
        ...rest
    } = experience

    return {
        ...rest,
        reviews: (reviews as review[]).map(
            ({ user: { profile: { firstName, lastName } }, ...rest }) => ({
                firstName,
                lastName,
                ...rest,
            }),
        ),
        location: translation,
    }
}

function latestExperiencesTransformation(experiences: Awaited<ReturnType<typeof getLatestExperiences>>) {
    return experiences.map(({ _count: { reviews: reviewCount },
        location: { translations: [{ name: cityName }] }, averageRating,
        translations: [{ title }], ...rest
    }) => {
        return {
            averageRating,
            reviewCount,
            title,
            details: cityName,
            rating: averageRating !== null
                ? `★ ${averageRating.toFixed(2)} (${reviewCount})`
                : undefined,
            ...rest
        }
    })
}

function similarExperiencesTransformation(experiences:
    Awaited<ReturnType<typeof getSimilarExperiencesByCategory>>) {
    return experiences.map(({ translations: [{ title }],
        coverImage, _count: { reviews: reviewCount },
        averageRating, location: {
            city: { translations: [{ name: cityName }] },
        }, ...rest }) => {
        return {
            title,
            cityName,
            coverImage,
            review: { averageRating, count: reviewCount },
            ...rest
        }
    })
}

function experienceSlugsTransformation(experiences: { slug: string }[]) {
    return experiences.map(({ slug }) => slug)
}
export {
    experiencePageTransformation,
    latestExperiencesTransformation,
    similarExperiencesTransformation,
    experienceSlugsTransformation,
}