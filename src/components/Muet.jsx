import React from "react";
import '../css/Remote.css';


function Muet() {


    function HandleMuet() {
        console.log("muet")
    }

    let muet = <svg xmlns="http://www.w3.org/2000/svg" width="108" height="59" viewBox="0 0 108 59" fill="none">
        <g filter="url(#filter0_d_64_31)">
            <rect x="4" width="100" height="51" rx="15" fill="#3C3FFC" />
        </g>
        <path d="M74 21L62 33M62 21L74 33M50 13L40 21H32V33H40L50 41V13Z" stroke="#1E1E1E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <defs>
            <filter id="filter0_d_64_31" x="0" y="0" width="108" height="59" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_64_31" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_64_31" result="shape" />
            </filter>
        </defs>
    </svg>

    return (
        <div className="volume" onClick={HandleMuet}>
            {muet}
        </div>
    )
}
export default Muet;