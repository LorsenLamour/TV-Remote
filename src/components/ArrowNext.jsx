import React from "react";
import '../css/Remote.css';


function ArrowNext() {


    function HandleNextBtn() {
        console.log("nextbtn")
    }

    let arrowNext = <svg width="39" height="52" viewBox="0 0 39 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#filter0_i_34_36)">
            <path d="M38.2239 25.4992L0.529832 0.238589L0.920123 51.3326L38.2239 25.4992Z" fill="white" />
        </g>
        <defs>
            <filter id="filter0_i_34_36" x="0.529846" y="0.238586" width="37.694" height="55.094" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend mode="normal" in2="shape" result="effect1_innerShadow_34_36" />
            </filter>
        </defs>
    </svg>

    return (
        <div className="arrowNext" onClick={HandleNextBtn}>
            {arrowNext}
        </div>
    )
}
export default ArrowNext;