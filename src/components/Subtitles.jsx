import React from "react";
import '../css/Remote.css';


function Subtitles() {


    function HandleSubtitles() {
        console.log("Subtitles")
    }


    return (
        <div className="subtitle" id="subtitle">
        <button className="buttonColor" type="button" onClick={HandleSubtitles}>Subtitles</button>
    </div>    )
}
export default Subtitles;