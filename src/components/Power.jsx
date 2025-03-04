import React, {useState} from "react";
import '../css/Remote.css';

// const videoList = [
//     "https://transfertco.ca/video/DBillPrelude.mp4",
//     "https://transfertco.ca/video/DBillSpotted.mp4",
//     "https://transfertco.ca/video/usa23_7_02.mp4",
//   ];
  

function Power() {


    const [currentSession, setCurrentSession] = useState(null);

    function HandlePower() {
        const sessionRequest = new chrome.cast.SessionRequest(chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID);
        const apiConfig = new chrome.cast.ApiConfig(sessionRequest, sessionListener, receiverListener);

  
        chrome.cast.initialize(apiConfig, onInitSuccess, onError);

    }
    
    function sessionListener (newSession) {			
        console.log("CurrentSession received", newSession);
        setCurrentSession(newSession);
    };

    function receiverListener(availability) {
        if (availability === chrome.cast.ReceiverAvailability.AVAILABLE) {
            console.log('Un récepteur est disponible')
        } else {
            console.log('Aucun récepteur disponible')
        }
    }

    // function newSession(sessionId, appId, receiver){
    //     console.log('Chrome connecté', sessionId, appId, receiver)
    // }
    // function downloadVideo(videoList){
    //     const request = new chrome.cast.media.LoadRequest(mediaInfo);
    //     const mediaInfo = new chrome.cast.media.MediaInfo(videoList[currentVideoIndex], defaultContentType);
    
    //     session.downloadVideo(request)
    //   }
    // currentSession.downloadVideo(request, mediaSession => {
    //     console.log('Media chargé avec succès (Promise)');
    //     initializeMediaSession(mediaSession);
    // }, onError);
    
    function onError(error){
        console.log('Erreur lors de la connexion', error)
    }
    
    function onInitSuccess(){
        console.log('Chrome cast connecté avec succès!')
    }


    let power;

    power = <svg xmlns="http://www.w3.org/2000/svg" width="88" height="83" viewBox="0 0 88 83" fill="none">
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








    return (
        <div className="power" onClick={HandlePower}>
            {power}
        </div>
    )
}
export default Power;