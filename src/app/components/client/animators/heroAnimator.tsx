"use client"

import React from 'react';
import {useGSAP} from "@gsap/react";
import {gsap} from "gsap";
import {SplitText} from "gsap/SplitText";

function HeroAnimator() {
    useGSAP(() => {
        gsap.registerPlugin(SplitText);

        const split = SplitText.create("#hero-title", {
            type: "words",
            mask: "words",
        });

        gsap.from(split.words, {
            y: "140%",
            rotateZ: 10,
            stagger: 0.1,
            duration: 1.3,
            ease: "expo.inOut",
            delay: 2.2,
        });
    });

    return (
        <div className="absolute"></div>
    );
}

export default HeroAnimator;