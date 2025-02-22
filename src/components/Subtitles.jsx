import React from "react";
import '../css/Remote.css';
import { useTranslation } from 'react-i18next';



function Subtitles() {
    const { t } = useTranslation();

    function HandleSubtitles() {
        console.log("Subtitles")
    }


    return (
        <div className="subtitle" id="subtitle">
        <button className="buttonColor" type="button" onClick={HandleSubtitles}>{t('translation.subtitles')}</button>
    </div>    
    )
}
export default Subtitles;