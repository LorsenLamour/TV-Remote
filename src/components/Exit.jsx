import React from "react";
import '../css/Remote.css';


function Exit() {


    function HandleExit() {
        console.log("Exit")
    }

    let exit = <svg xmlns="http://www.w3.org/2000/svg" width="74" height="76" viewBox="0 0 74 76" fill="none">
        <g filter="url(#filter0_d_63_73)">
            <rect x="4" width="66" height="68" rx="15" fill="#D8D8FF" />
        </g>
        <path d="M31 52H23C21.9391 52 20.9217 51.5786 20.1716 50.8284C19.4214 50.0783 19 49.0609 19 48V20C19 18.9391 19.4214 17.9217 20.1716 17.1716C20.9217 16.4214 21.9391 16 23 16H31M45 44L55 34M55 34L45 24M55 34H31" stroke="#1E1E1E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <defs>
            <filter id="filter0_d_63_73" x="0" y="0" width="74" height="76" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_63_73" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_63_73" result="shape" />
            </filter>
        </defs>
    </svg>


    return (
        <div className="exit" onClick={HandleExit}>
            {exit}
        </div>
    )
}
export default Exit;