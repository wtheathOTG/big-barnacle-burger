import React from 'react';
import HeroAnimator from "@/app/components/client/animators/heroAnimator";

function Hero() {
    return (
        <div className="w-full h-screen flex justify-start items-end">
            <h1 id="hero-title" className="relative pl-2 text-9xl font-bold">Will Heath</h1>
            <HeroAnimator />
        </div>
    );
}

export default Hero;