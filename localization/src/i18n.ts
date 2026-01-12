import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import ru from '@/shared/localization/ru.json';
import en from '@/shared/localization/en.json';
import it from '@/shared/localization/it.json';

i18n.use(initReactI18next).init({
    resources: {
        ru: { translation: ru },
        en: { translation: en },
        it: { translation: it }
    },
    lng: localStorage.getItem('lang') || 'ru',
    fallbackLng: 'ru',
    debug: true,

    interpolation: {
        escapeValue: false
    }
});

export default i18n;
