import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import '../i18n.js';
import '../css/header.css';

const Header = () => {
    const { t, i18n } = useTranslation();
    const [language, setLanguage] = useState('en');

    const handleChangeLanguage = () => {
        console.log('Changing language');

        if (language === 'fr') {
            setLanguage('en');
        } else if (language === 'en') {
            setLanguage('lat');
        } else {
            setLanguage('fr');
        }

        i18n.changeLanguage(language);
    };


    return (
        <div className='header'>
            <p>{t('translation.translate')}</p>
            <button className='intro' onClick={handleChangeLanguage}>{language}</button>
        </div>
    );
}

export default Header;