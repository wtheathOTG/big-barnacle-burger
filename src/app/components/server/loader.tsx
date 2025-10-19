import React from 'react';
import LoaderAnimator from "@/app/components/client/animators/loaderAnimator";

function Loader() {
    return (
        <div
            className="z-1000 fixed top-0 left-0 w-full h-screen flex justify-between"
        >
            <div
                className="z-1010 absolute w-full top-1/2 -translate-y-1/2
                    text-2xl tracking-wide grid grid-cols-[1fr_0.085rem_1fr] gap-x-1 items-center"
            >
                <div id="loader-text-container-1" className="flex justify-end overflow-hidden opacity-0">
                    <p id="loader-text-1" className="pr-3">Will Heath</p>
                </div>
                <div id="loader-divider" className="bg-white h-6 w-full opacity-0"></div>
                <div id="loader-text-container-2" className="flex justify-start overflow-hidden opacity-0">
                    <p id="loader-text-2" className="pl-3 font-thin">Portfolio</p>
                </div>
            </div>
            {/*<p*/}
            {/*    className="z-1010 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2*/}
            {/*        text-2xl tracking-wide"*/}
            {/*>*/}
            {/*    <span id="loader-text-1" className="inline-block opacity-0">Will Heath</span>{" "}*/}
            {/*    <span id="loader-text-2" className="inline-block font-thin opacity-0">Portfolio</span>*/}
            {/*</p>*/}
            <div id="loader-block-1" className="h-full flex-1 bg-zinc-900"></div>
            <div id="loader-block-2" className="h-full flex-1 bg-zinc-900"></div>
            <LoaderAnimator />
        </div>
    );
}

export default Loader;