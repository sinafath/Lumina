import {  ImageHero,     TrustFeature } from "@/pageComponents/Home";
import { Container } from "lucide-react";

export default function HomePage() {
    return (
        <>
            <Container className="col w-full">
                <ImageHero />
            </Container>    
            
                <TrustFeature />
        </>
    );
}