import React from "react";
import '../css/Remote.css';

function VolumeDown({ volumed }) {

    let volumeDown = (
        <svg xmlns="http://www.w3.org/2000/svg" width="108" height="59" viewBox="0 0 108 59" fill="none">
            <g filter="url(#filter0_d_64_30)">
                <rect x="4" width="100" height="51" rx="15" fill="#9698ED" />
            </g>
            <path 
                d="M62.08 19.92C63.9547 21.7953 65.0079 24.3384 65.0079 26.99C65.0079 29.6416 63.9547 32.1847 62.08 34.06M53 13L43 21H35V33H43L53 41V13Z" 
                stroke="#1E1E1E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" 
            />
            <defs>
                <filter id="filter0_d_64_30" x="0" y="0" width="108" height="59" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                    <feOffset dy="4" />
                    <feGaussianBlur stdDeviation="2" />
                    <feComposite in2="hardAlpha" operator="out" />
                    <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_64_30" />
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_64_30" result="shape" />
                </filter>
            </defs>
        </svg>
    );

    return (
        <div className="volume" onClick={volumed}>
            {volumeDown}
        </div>
    );
}

export default VolumeDown;
