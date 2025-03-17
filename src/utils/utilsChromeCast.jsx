import { useState, useEffect } from 'react';

export const utilChromeCast = () => {
    const [currentSession, setCurrentSession] = useState(null);
    const [mediaSession, setMediaSession] = useState(null);
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

    const videoList = [
        "https://transfertco.ca/video/DBillPrelude.mp4",
        "https://transfertco.ca/video/DBillSpotted.mp4",
        "https://transfertco.ca/video/usa23_7_02.mp4",
    ];

    function handlePowerBtn() {
        const sessionRequest = new chrome.cast.SessionRequest(chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID);
        const apiConfig = new chrome.cast.ApiConfig(sessionRequest, sessionListener, receiverListener);
    
        chrome.cast.initialize(apiConfig,onInitSuccess,onError);
    }
    

    // Ceci va charger le média dans la session courante
    useEffect(() => {
        if (currentSession) {
            loadMediaToSession();
        }
    }, [currentSession]);

    const initializeMediaSession = (newSession) => {
        setMediaSession(newSession);
    };

    // À tester
    function handlePause() {
        if (mediaSession) {
            mediaSession.pause(new chrome.cast.media.PauseRequest(), onSuccessMedia, onError);
        } else {
            console.log('Aucune session en cours');
        }
    }

    function handlePlay() {
        if (mediaSession) {
            mediaSession.play(new chrome.cast.media.PlayRequest(), onSuccessMedia, onError);
        } else {
            console.log('Aucune session en cours');
        }
    }


    function VolumeUp() {
        if (mediaSession) {
            mediaSession.setVolume(new chrome.cast.media.VolumeRequest(0.1), onSuccessMedia, onError);
        } else {
            console.log('Aucune session en cours');
        }
    }

    function VolumeDown() {
        if (mediaSession) {
            mediaSession.setVolume(new chrome.cast.media.VolumeRequest(-0.1), onSuccessMedia, onError);
        } else {
            console.log('Aucune session en cours');
        }
    }
    function ArrowBackBtn() {
        if (currentSession) {
            const newIndex = (currentVideoIndex - 1 + videoList.length) % videoList.length;
            setCurrentVideoIndex(newIndex);  
            loadMediaToSession(videoList[newIndex]);  
        } else {
            console.log("Erreur : aucune session en cours");
        }
    }
    
    function ArrowNextBtn() {
        if (currentSession) {
            const newIndex = (currentVideoIndex + 1) % videoList.length;
            setCurrentVideoIndex(newIndex);  
            loadMediaToSession(videoList[newIndex]);  
        } else {
            console.log("Erreur : aucune session en cours");
        }
    }
    
//

    const loadMediaToSession = () => {
        const mediaInfo = new chrome.cast.media.MediaInfo(videoList[currentVideoIndex], 'video/mp4');
        const request = new chrome.cast.media.LoadRequest(mediaInfo);
        
        currentSession.loadMedia(request, (media) => {
            console.log(onInitSuccess);
            initializeMediaSession(media);
        }, onError);
    };

    function sessionListener(newSession) {
        console.log("CurrentSession received");
        setCurrentSession(newSession);
    };

    function receiverListener(availability) {
        if (availability === chrome.cast.ReceiverAvailability.AVAILABLE) {
            console.log('Un récepteur est disponible');
        } else {
            console.log('Aucun récepteur disponible');
        }
    }

    function onError(error) {
        console.log('Erreur lors de la connexion : ', error);
    }

    function onInitSuccess() {
        console.log('Chrome cast connecté avec succès!');
    }

    function onSuccessMedia(media) {
        console.log('Media chargé et joué avec succès', media);
    }

    return { handlePowerBtn, handlePause, handlePlay, VolumeDown, VolumeUp, ArrowBackBtn,ArrowNextBtn };
};
