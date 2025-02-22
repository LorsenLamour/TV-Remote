import React from "react";
import '../css/Remote.css';


function ArrowBack() {


    function HandleBackbtn() {
        console.log("Backbtn")
    }

    let arrowback;
    arrowback = <svg width="38" height="52" viewBox="0 0 38 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#filter0_i_34_37)">
            <path d="M0.225334 25.4992L37.9194 0.238589L37.5291 51.3326L0.225334 25.4992Z" fill="white" />
        </g>
        <defs>
            <filter id="filter0_i_34_37" x="0.225334" y="0.238586" width="37.6941" height="55.094" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend mode="normal" in2="shape" result="effect1_innerShadow_34_37" />
            </filter>
        </defs>
    </svg>

    return (
        <div className="arrowBack" onClick={HandleBackbtn}>
            {arrowback}
        </div>
    )
}
export default ArrowBack;