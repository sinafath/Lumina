import { Currency } from "@/database/generated/prisma/enums";

type experience = {
    id: number;
    slug: string;
    location: {
        translations: {
            city: {
                translations: {
                    name: string;
                }[];
            } | null;
        }[];
    } | null;
    translations: {
        title: string;
    }[];
    images: {
        url: string;
        alt: string | null;
    }[];
    prices: {
        currency: Currency;
        amountCents: number;
    }[];
    reviews: {
        rating: number;
    }[];
    _count: {
        reviews: number;
    };
} | null

function experienceTransformation(experience: experience) {
    if (!experience) return null
    return ({
        slug: experience.slug,
        translation: experience.translations[0] ?? null,
        price: experience.prices[0] ?? null,
        image: experience.images[0] ?? null,
        city:
            experience.location?.translations[0]?.city?.translations[0] ?? null,
        review:
            experience._count.reviews > 0
                ? {
                    averageRating:
                        experience.reviews.reduce((sum, r) => sum + r.rating, 0) /
                        experience._count.reviews,
                    count: experience._count.reviews,
                }
                : null,
    })
}
export default experienceTransformation