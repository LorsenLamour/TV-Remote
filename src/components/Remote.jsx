import React from "react";
import '../css/Remote.css';
import { useTranslation } from 'react-i18next';


function Remote() {
        const { t } = useTranslation();


    return (
        <div className="container">

            <div className="background">

                <div className="power" id="power">
                    <svg xmlns="http://www.w3.org/2000/svg" width="88" height="83" viewBox="0 0 88 83" fill="none">
                        <g filter="url(#filter0_d_63_72)">
                            <ellipse cx="44" cy="37.5" rx="40" ry="37.5" fill="#FF0000" />
                        </g>
                        <path d="M56.72 27.28C59.2368 29.7976 60.9505 33.0049 61.6446 36.4964C62.3386 39.9879 61.9818 43.6068 60.6193 46.8955C59.2567 50.1842 56.9496 52.9951 53.9897 54.9727C51.0297 56.9503 47.5498 58.0058 43.99 58.0058C40.4302 58.0058 36.9503 56.9503 33.9903 54.9727C31.0304 52.9951 28.7233 50.1842 27.3607 46.8955C25.9982 43.6068 25.6414 39.9879 26.3354 36.4964C27.0295 33.0049 28.7432 29.7976 31.26 27.28M44 18V38" stroke="#1E1E1E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                        <defs>
                            <filter id="filter0_d_63_72" x="0" y="0" width="88" height="83" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                                <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha" />
                                <feOffset dy="4" />
                                <feGaussianBlur stdDeviation="2" />
                                <feComposite in2="hardAlpha" operator="out" />
                                <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                                <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_63_72" />
                                <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_63_72" result="shape" />
                            </filter>
                        </defs>
                    </svg>

                </div>

                <div className="subtitle" id="subtitle">
                    <button className="buttonColor" type="button">{t('translation.subtitles')}</button>
                </div>

                <div className="exit" id="exit">
                    <svg xmlns="http://www.w3.org/2000/svg" width="74" height="76" viewBox="0 0 74 76" fill="none">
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
                    <h3 className="textReturn">{t('translation.exit')}</h3>

                </div>


                <div className="volume" id="volumeUp">
                    <svg xmlns="http://www.w3.org/2000/svg" width="108" height="59" viewBox="0 0 108 59" fill="none">
                        <g filter="url(#filter0_d_64_32)">
                            <rect x="4" width="100" height="51" rx="15" fill="#9698ED" />
                        </g>
                        <path d="M68.14 12.86C71.8894 16.6105 73.9957 21.6967 73.9957 27C73.9957 32.3033 71.8894 37.3894 68.14 41.14M61.08 19.92C62.9547 21.7953 64.0079 24.3383 64.0079 26.99C64.0079 29.6416 62.9547 32.1847 61.08 34.06M52 13L42 21H34V33H42L52 41V13Z" stroke="#1E1E1E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                        <defs>
                            <filter id="filter0_d_64_32" x="0" y="0" width="108" height="59" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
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

                </div>
                <div className="volume" id="muet">

                    <svg xmlns="http://www.w3.org/2000/svg" width="108" height="59" viewBox="0 0 108 59" fill="none">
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


                </div>

                <div className="volume" id="volumeDown">

                    <svg xmlns="http://www.w3.org/2000/svg" width="108" height="59" viewBox="0 0 108 59" fill="none">
                        <g filter="url(#filter0_d_64_30)">
                            <rect x="4" width="100" height="51" rx="15" fill="#9698ED" />
                        </g>
                        <path d="M62.08 19.92C63.9547 21.7953 65.0079 24.3384 65.0079 26.99C65.0079 29.6416 63.9547 32.1847 62.08 34.06M53 13L43 21H35V33H43L53 41V13Z" stroke="#1E1E1E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                        <defs>
                            <filter id="filter0_d_64_30" x="0" y="0" width="108" height="59" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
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

                </div>


                <div className="center">

                    <div className="rewindup" id="rewindup">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <path d="M26 38L44 24L26 10V38Z" stroke="#F5F5F5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M4 38L22 24L4 10V38Z" stroke="#F5F5F5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>
                    </div>



                 

                        <svg width="131" height="136" viewBox="0 0 131 136" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <ellipse cx="65.5" cy="68" rx="65.5" ry="68" fill="#333333" />
                        </svg>

                        <div className="arrowNext" id="arrowNext">
                            <svg width="39" height="52" viewBox="0 0 39 52" fill="none" xmlns="http://www.w3.org/2000/svg">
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

                        </div>



                        <div className="pausePlay" id="pausePlay">
                            <svg xmlns="http://www.w3.org/2000/svg" width="88" height="77" viewBox="0 0 88 77" fill="none">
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

                        </div>
                        <div className="arrowBack" id="arrowBack">
                            <svg width="38" height="52" viewBox="0 0 38 52" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                        </div>

                    </div>



                    <div className="rewinddown" id="rewinddown">
                        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none" transform="rotate(180 24 24)">
                            <path d="M26 38L44 24L26 10V38Z" stroke="#F5F5F5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                            <path d="M4 38L22 24L4 10V38Z" stroke="#F5F5F5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                        </svg>

                    </div>

             




                <div className="return" id="return">
                    <svg xmlns="http://www.w3.org/2000/svg" width="90" height="79" viewBox="0 0 90 79" fill="none">
                        <g filter="url(#filter0_d_64_34)">
                            <rect x="4" width="82" height="71" rx="15" fill="#9698ED" />
                        </g>
                        <g clip-path="url(#clip0_64_34)">
                            <path d="M28.0874 13.1884L23.822 24.4048M23.822 24.4048L35.0383 28.6702M23.822 24.4048L35.5955 19.5528C39.157 17.9574 43.1405 17.5627 46.9459 18.4281C50.7512 19.2935 54.1722 21.3722 56.6935 24.351C59.2147 27.3297 60.6996 31.0472 60.9243 34.9432C61.1491 38.8393 60.1016 42.7028 57.9396 45.9518C55.7777 49.2007 52.6184 51.659 48.9378 52.9563C45.2572 54.2536 41.2547 54.3195 37.5334 53.1443C33.812 51.969 30.5735 49.6162 28.3056 46.4403C26.0377 43.2643 24.8634 39.4374 24.9597 35.5361" stroke="#1E1E1E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
                        </g>
                        <defs>
                            <filter id="filter0_d_64_34" x="0" y="0" width="90" height="79" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                                <feFlood flood-opacity="0" result="BackgroundImageFix" />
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

                    <h3 className="textReturn">{t('translation.return')}</h3>

                </div>


            </div>

        </div>
    )

} export default Remote;