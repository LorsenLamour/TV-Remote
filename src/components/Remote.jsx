import React from "react";
import '../css/Remote.css';
import { useTranslation } from 'react-i18next';
import Powerbutton from '../components/Power';
import Subtitles from "./Subtitles";
import Exit from "./Exit";
import Muet from "./Muet";
import VolumeDown from "./VolumeDown";
import VolumeUp from "./VolumeUp";
import ArrowNext from "./ArrowNext";
import ArrowBack from "./ArrowBack";
import PlayPause from "./PlayPause";
import RewindUp from "./RewindUp";
import Rewinddown from "./RewindDown";
import ReturnBtn from "./Return";
import { utilChromeCast } from "../utils/utilsChromeCast";



function Remote() {
    const { t } = useTranslation();
    const { handlePowerBtn, VolumeHigh, VolumeLow, ArrowBackBtn,ArrowNextBtn, VolumeMute, PlayPauseBtn,HandleRewindDownBtn,HandleRewindUpBtn,ReturnBttn,ExitBtn} = utilChromeCast();


    return (
        <div className="container">

            <div className="background">

                <Powerbutton handlepower={handlePowerBtn} />

                <Subtitles />

                <Exit exitBtn={ExitBtn} />
                <h3 className="textExit">{t('translation.exit')}</h3>

                <VolumeUp volumeu={VolumeHigh}/>

                <Muet mute={VolumeMute}/>

                <VolumeDown volumed={VolumeLow}/>

                <ArrowNext handlen = {ArrowNextBtn}/>

                <div className="center">
                    <RewindUp forwardBtn={HandleRewindUpBtn} />
                    <svg width="131" height="136" viewBox="0 0 131 136" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <ellipse cx="65.5" cy="68" rx="65.5" ry="68" fill="#333333" />
                    </svg>
                    <PlayPause playstop={PlayPauseBtn}/>
                </div>
                <ArrowBack handleb={ArrowBackBtn} />

                <Rewinddown backwardBtn={HandleRewindDownBtn} />

                <ReturnBtn btnret={ReturnBttn} />
                <h3 className="textReturn">{t('translation.return')}</h3>

            </div>

        </div>
    )

} export default Remote;