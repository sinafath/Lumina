import type { ComponentProps } from "react";

function FeatureSection(props: ComponentProps<"section">) {
    return <section className="w-full lg:basis-1/2 lg:flex" {...props} />;
}

export default FeatureSection;