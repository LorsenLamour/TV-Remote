import { useState, useEffect } from 'react';

export const utilChromeCast = () => {
    const [currentSession, setCurrentSession] = useState(null);
    const [mediaSession, setMediaSession] = useState(null);
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
    const [receiverVolume, setReceiverVolume] = useState(0.5);
    const [isPlaying, setIsPlaying] = useState(true);


    const videoList = [
        "https://transfertco.ca/video/DBillPrelude.mp4",
        "https://transfertco.ca/video/DBillSpotted.mp4",
        "https://transfertco.ca/video/usa23_7_02.mp4",
    ];

    function handlePowerBtn() {
        const sessionRequest = new chrome.cast.SessionRequest(chrome.cast.media.DEFAULT_MEDIA_RECEIVER_APP_ID);
        const apiConfig = new chrome.cast.ApiConfig(sessionRequest, sessionListener, receiverListener);

        chrome.cast.initialize(apiConfig, onInitSuccess, onError);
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

    function VolumeMute() {
        if (currentSession) {
            currentSession.setReceiverMuted(true, () => {
                setReceiverVolume(0);
            }, onError);
        } else {
            console.log('Aucune session en cours');
        }

    }



    function PlayPauseBtn() {
        if (mediaSession) {
            if (isPlaying) {
                console.log("Pause");
                mediaSession.pause(null, onSuccessMedia, onError);
            } else {
                console.log("Play");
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


    function ExitBtn() {

        const session = handlePowerBtn;
        let messageExit = "Déconnexion réussie";

        if (session) {
            session.stop(messageExit);
        } else {
            console.log("Erreur : aucune session en cours");
        }
    }
    function ReturnBttn() {

        if (mediaSession) {
            if (isPlaying) {
                const ind = (currentVideoIndex === 0) % videoList.length;
                setCurrentVideoIndex(ind)
                loadMediaToSession(videoList[ind]);
            }
        }

    }


    //  function HandleRewindDownBtn() {
    //     if(mediaSession){
    //         if(isPlaying){
    //             const isTenthVideo = (currentVideoIndex === 10);
    //             const indrew = isTenthVideo % videoList.length;
    //             console.log(isTenthVideo)
    //             setCurrentVideoIndex(indrew)
    //             loadMediaToSession(videoList[indrew]);
    //         }
    //     }

    //  }
    //  function HandleRewindUpBtn() {
    //     if(mediaSession){
    //         if(isPlaying){
    //             const isTenthVideo = (currentVideoIndex === 10);
    //             const indrew = isTenthVideo % videoList.length;

    //             console.log(isTenthVideo)
    //             setCurrentVideoIndex(indrew)
    //             loadMediaToSession(videoList[indrew]);
    //         }
    //     }
    //  }

    function HandleRewindDownBtn() {
        if (mediaSession) {
            if (isPlaying) {
                // Utiliser mediaSession.media.currentTime pour obtenir la position actuelle de la vidéo
                const currentTime = mediaSession.media.currentTime;
                const newTime = Math.max(currentTime - 10, 0);  // Ne pas aller en dessous de 0
                mediaSession.seek(newTime, onSuccessMedia, onError); // Appliquer le changement de position
            }
        }
    }

    // function HandleRewindUpBtn() {
    //     if (mediaSession) {
    //         if (isPlaying) {
    //             // Utiliser mediaSession.media.currentTime pour obtenir la position actuelle de la vidéo
    //             const currentTime = mediaSession.media.currentTime;
    //             const newTime = currentTime + 10; // Avancer de 10 secondes
    //             mediaSession.seek(newTime, onSuccessMedia, onError); // Appliquer le changement de position
    //         }
    //     }
    // }


    function HandleRewindUpBtn() {
        if (mediaSession) {
            if (isPlaying) {
                console.log("sss");
                // Récupérer la position actuelle de lecture et avancer de 10 secondes
                const currentTime = mediaSession.getEstimatedTime();
                console.log("sss");;
                console.log(currentTime);
                const newTime = currentTime + 10;
                console.log(newTime)
                mediaSession.seek(newTime, onSuccessMedia, onError); // Appliquer le changement de position
               // console.log(mediaSession.seek(newTime))
            }
        }
    }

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
        ArrowBackBtn, ArrowNextBtn, VolumeMute,
        PlayPauseBtn, HandleRewindDownBtn, HandleRewindUpBtn, ExitBtn, ReturnBttn
    };
};
