import { useState, useEffect } from 'react';

export const utilChromeCast = () => {
    const [currentSession, setCurrentSession] = useState(null);
    const [mediaSession, setMediaSession] = useState(null);
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const [receiverVolume, setReceiverVolume] = useState(0.5);
    const [isPlaying, setIsPlaying] = useState(true);

    const seekValue = 11;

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


    function VolumeHigh() {
        if (currentSession) {
            const newVolume = Math.min(receiverVolume + 0.1, 1);
            currentSession.setReceiverVolumeLevel(newVolume, () => {
                setReceiverVolume(newVolume);
            }, onError);
        } else {
            console.log('Aucune session en cours');
        }
    }
    
    function VolumeLow() {
        if (currentSession) {
            const newVolume = Math.max(receiverVolume - 0.1, 0);
            currentSession.setReceiverVolumeLevel(newVolume, () => {
                setReceiverVolume(newVolume);
            }, onError);
        } else {
            console.log('Aucune session en cours');
        }
    }

    function VolumeMute(){
        if (currentSession) {
            currentSession.setReceiverMuted(true, () => {
                setReceiverVolume(0);
            }, onError);
        } else {
            console.log('Aucune session en cours');
        } 

    }
    
    
    
    function PlayPauseBtn() {
        if (mediaSession){
            if (isPlaying){
                mediaSession.pause(null, onSuccessMedia, onError);
            } else {
                mediaSession.play(null, onSuccessMedia, onError);
            }
            setIsPlaying(!isPlaying);
        }
    }
    
    // Fonctions manquantes : Exit, RewindUp, RewindDown, Return
    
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

    // Ne fonctionne pas
    // function ExitBtn() {
        
    //     const session = chrome.cast.getSession();
    //     let messageExit = "Déconnexion réussie";

    //     if(session){
    //         session.stop(messageExit);
    //     } else {
    //         console.log("Erreur : aucune session en cours");
    //     }
    // }


    // function SeekBy(seconds){
    //     if (mediaSession){
    //         let request = new chrome.cast.media.SeekRequest();
    //         request.currentTime = mediaSession.getEstimateTime() + seconds;
    //         mediaSession.seek(request, onSuccessMedia, onError);
    //     } else {
    //         console.log("Erreur : aucune session en cours");
    //     }
    // }

    // function HandleRewindDownBtn() {
    //     SeekBy(-seekValue)
    // }
    // function HandleRewindUpBtn() {
    //     SeekBy(seekValue)
    // }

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

    return { 
        handlePowerBtn, VolumeHigh, VolumeLow, 
        ArrowBackBtn,ArrowNextBtn, VolumeMute, 
        PlayPauseBtn
     };
};
