import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../i18n.js';
import '../css/header.css';

const Header = () => {
    const { t, i18n } = useTranslation();
    const [language, setLanguage] = useState('en');
    const [title, setTitle] = useState('Translate');
    
    const handleChangeLanguage = () => {
        console.log('Changing language');
        
        let newLanguage = '';
        let newTitle = '';

        if (language === 'fr' && title === 'Traduire') {
            newLanguage = 'en';
            newTitle = 'Translate';
        } else if (language === 'en' && title === 'Translate') {
            newLanguage = 'lat';
            newTitle = 'Translate';
        } else {
            newLanguage = 'fr';
            newTitle = 'Traduire';
        }

        setTitle(newTitle);
        setLanguage(newLanguage);
        i18n.changeLanguage(language);
    };
    
    
    return (
        <div className='header'>
            <p>{title}</p>
            <button className='intro' onClick={handleChangeLanguage}>{language}</button>
        </div>
    );
}

export default Header;