import React from "react";
import '../css/Remote.css';


function Rewinddown() {


    function HandleRewinddown() {
        console.log("Rewind down")
    }

    let rewinddown = <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48" fill="none" transform="rotate(180 24 24)">
        <path d="M26 38L44 24L26 10V38Z" stroke="#F5F5F5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M4 38L22 24L4 10V38Z" stroke="#F5F5F5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
    </svg>

    return (
        <div className="rewinddown" onClick={HandleRewinddown}>
            {rewinddown}
        </div>
    )
}
export default Rewinddown;