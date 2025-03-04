// const sessionRequest = new chrome.cast.SessionRequest(appId);
// const apiConfig = new chrome.cast.ApiConfig(sessionRequest, sessionListener, receiverListener);

// const videoList = [
//     "https://transfertco.ca/video/DBillPrelude.mp4",
//     "https://transfertco.ca/video/DBillSpotted.mp4",
//     "https://transfertco.ca/video/usa23_7_02.mp4",
//   ];

//   function downloadVideo(videoList){
//     const request = new chrome.cast.media.LoadRequest(mediaInfo);
//     const mediaInfo = new chrome.cast.media.MediaInfo(videoList[currentVideoIndex], defaultContentType);

//     session.downloadVideo(request)
//   }

//   function connectCast() {
// sessionRequest
// apiConfig
  
//     chrome.cast.initialize(apiConfig, onInitSuccess, onError);
//   }

// // function newSession(sessionId, appId, receiver){
// //     console.log('Chrome connecté', sessionId, appId, receiver)
// // }

//   const sessionListener = (newSession) => {			
//     console.log("CurrentSession received");
//     setCurrentSession(newSession);
// };

// currentSession.loadMedia(request, mediaSession => {
//     console.log('Media chargé avec succès (Promise)');
//     initializeMediaSession(mediaSession);
// }, onError);
