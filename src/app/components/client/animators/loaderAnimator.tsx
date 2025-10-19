"use client"

import React from 'react';
import {useGSAP} from "@gsap/react";
import {gsap} from "gsap";

function LoaderAnimator() {
    useGSAP(() => {
        const text1 = document.getElementById("loader-text-1");
        const text2 = document.getElementById("loader-text-2");

        const container1 = document.getElementById("loader-text-container-1");
        const container2 = document.getElementById("loader-text-container-2");

        const block1 = document.getElementById("loader-block-1");
        const block2 = document.getElementById("loader-block-2");

        const divider = document.getElementById("loader-divider");

        const tl = gsap.timeline();
        tl.fromTo(container1,
            {y: "-100%", opacity: 0},
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "expo.inOut"
            },
        );
        tl.fromTo(container2,
            {y: "100%", opacity: 0},
            {
                y: 0,
                opacity: 1,
                duration: 1,
                ease: "expo.inOut"
            },
            "<"
        );
        tl.to(divider, {
            opacity: 1,
            duration: 1,
            ease: "expo.inOut"
        }, "<");

        tl.to(text1, {
            x: "100%",
            duration: 0.75,
            ease: "expo.in",
        }, "+=0.5");
        tl.to(text2, {
            x: "-100%",
            duration: 0.75,
            ease: "expo.in",
        }, "<");
        tl.to(divider, {
            opacity: 0,
            duration: 0.75,
            ease: "expo.in"
        }, "<0.2");

        tl.to([block1, block2], {
            y: "-100%",
            duration: 1.4,
            ease: "expo.inOut",
            stagger: 0.1,
        }, "<0.3");

    });

    return (
        <div className="absolute"></div>
    );
}

export default LoaderAnimator;