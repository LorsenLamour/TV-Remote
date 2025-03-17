import React, { useState } from "react";
import '../css/Remote.css';
import { utilChromeCast } from "../utils/utilsChromeCast";

function PlayPause() {

    const { handlePause } = utilChromeCast();
    const { handlePlay } = utilChromeCast();

    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlayPause = () => {
        if(isPlaying){
            handlePause();
            setIsPlaying(false);
        } else {
            handlePlay();
            setIsPlaying(true);
        }
    }

    let playpause = <svg xmlns="http://www.w3.org/2000/svg" width="88" height="77" viewBox="0 0 88 77" fill="none">
        <g filter="url(#filter0_d_64_33)">
            <rect x="4" width="80" height="69" rx="15" fill="white" />
        </g>
        <path d="M26.0886 18.5L45.9367 35L26.0886 51.5V18.5Z" stroke="#1E1E1E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M55.1519 20.3333H49.481V49.6667H55.1519V20.3333Z" stroke="#1E1E1E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M66.4937 20.3333H60.8228V49.6667H66.4937V20.3333Z" stroke="#1E1E1E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <defs>
            <filter id="filter0_d_64_33" x="0" y="0" width="88" height="77" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_64_33" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_64_33" result="shape" />
            </filter>
        </defs>
    </svg>

    return (
    
        <div className="pausePlay" onClick={handlePlayPause}>
            {playpause}
        </div>
    )
}
export default PlayPause;