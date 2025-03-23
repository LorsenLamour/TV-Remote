import React from "react";
import '../css/Remote.css';

function VolumeUp({ volumeu }) {
    let volumeUp = (
        <svg xmlns="http://www.w3.org/2000/svg" width="108" height="59" viewBox="0 0 108 59" fill="none">
            <g filter="url(#filter0_d_64_32)">
                <rect x="4" width="100" height="51" rx="15" fill="#9698ED" />
            </g>
            <path 
                d="M68.14 12.86C71.8894 16.6105 73.9957 21.6967 73.9957 27C73.9957 32.3033 71.8894 37.3894 68.14 41.14M61.08 19.92C62.9547 21.7953 64.0079 24.3383 64.0079 26.99C64.0079 29.6416 62.9547 32.1847 61.08 34.06M52 13L42 21H34V33H42L52 41V13Z" 
                stroke="#1E1E1E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" 
            />
            <defs>
                <filter id="filter0_d_64_32" x="0" y="0" width="108" height="59" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="4" />
                    <feGaussianBlur stdDeviation="2" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_64_32" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_64_32" result="shape" />
                </filter>
            </defs>
        </svg>
    );

    return (
        <div className="volume" onClick={volumeu}>
            {volumeUp}
        </div>
    );
}

export default VolumeUp;
