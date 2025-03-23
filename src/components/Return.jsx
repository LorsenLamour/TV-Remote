import React from "react";
import '../css/Remote.css';


function ReturnBtn() {


    function HandleReturnBtn() {
        console.log("ReturnBtn")
    }

    let returnbtn;

    returnbtn = <svg width="90" height="79" viewBox="0 0 90 79" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g filter="url(#filter0_d_64_34)">
            <rect x="4" width="82" height="71" rx="15" fill="#9698ED" />
        </g>
        <g clipPath="url(#clip0_64_34)">
            <path d="M28.0874 13.1884L23.822 24.4048M23.822 24.4048L35.0383 28.6702M23.822 
            24.4048L35.5955 19.5528C39.157 17.9574 43.1405 17.5627 46.9459 18.4281C50.7512 
            19.2935 54.1722 21.3722 56.6935 24.351C59.2147 27.3297 60.6996 31.0472 60.9243 
            34.9432C61.1491 38.8393 60.1016 42.7028 57.9396 45.9518C55.7777 49.2007 52.6184 
            51.659 48.9378 52.9563C45.2572 54.2536 41.2547 54.3195 37.5334 53.1443C33.812 
            51.969 30.5735 49.6162 28.3056 46.4403C26.0377 43.2643 24.8634 39.4374 24.9597 35.5361" 
            stroke="#1E1E1E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <defs>
            <filter id="filter0_d_64_34" x="0" y="0" width="90" height="79" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_64_34" />
                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_64_34" result="shape" />
            </filter>
            <clipPath id="clip0_64_34">
                <rect width="48" height="48" fill="white" transform="translate(29.0616 5) rotate(20.8211)" />
            </clipPath>
        </defs>
    </svg>

    return (
        <div className="returnbtn" onClick={HandleReturnBtn}>
            {returnbtn}
        </div>
    )
}
export default ReturnBtn;