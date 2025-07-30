import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import HttpBackend from 'i18next-http-backend';
import {
  DETECTED_LANG,
  LANGUAGE_KEY_SESSION,
  LANGUAGE_LOCATION_MODEL,
  QUERY_KEY,
} from '@/utils/langHelper';

const fetchStateCode = async (latitude, longitude) => {
  const apiKey = 'AIzaSyCIRtwqh-6iMbNcrao6LM-FHCwIdfQmdhs';
  const url = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${apiKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (data.results.length > 0) {
      const addressComponents = data.results[0].address_components;
      const stateComponent = addressComponents.find((component) =>
        component.types.includes('administrative_area_level_1'),
      );

      if (stateComponent) {
        const stateCode = stateComponent.short_name;
        return stateCode;
      } else {
        return null;
      }
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};

const fetchGeolocationData = async () => {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    localStorage.setItem(LANGUAGE_LOCATION_MODEL, false);
    return null;
  }

  try {
    const position = await new Promise((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject);
    });
    const { latitude, longitude } = position.coords;
    return { latitude, longitude };
  } catch (error) {
    localStorage.setItem(LANGUAGE_LOCATION_MODEL, false);
    return null;
  }
};

function getCookieValue(cookieName) {
  const cookies = document.cookie.split(';');
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i].trim().split('=');
    if (cookie[0] === cookieName) {
      return cookie[1];
    }
  }
}

const locationBasedDetector = {
  type: 'languageDetector',
  async: true,
  detect: async (callback) => {
    if (typeof window !== 'undefined') {
      const queryParams = new URLSearchParams(window.location.search);
      let lgn = queryParams.get(QUERY_KEY);
      if (lgn !== null && lgn !== undefined) {
        localStorage.setItem(LANGUAGE_LOCATION_MODEL, false);
        localStorage.setItem(DETECTED_LANG, false);
      } else if (
        localStorage.getItem(DETECTED_LANG) === null ||
        localStorage.getItem(DETECTED_LANG) === undefined
      ) {
        const languageMap = {
          IN: {
            AN: 'hi', // Andaman and Nicobar Islands -> Hindi
            AP: 'te', // Andhra Pradesh -> Telugu
            AR: 'hi', // Arunachal Pradesh -> Hindi
            AS: 'as', // Assam -> Assamese
            BR: 'hi', // Bihar -> Hindi
            CH: 'hi', // Chandigarh -> Hindi
            CG: 'hi', // Chhattisgarh -> Hindi
            DD: 'gu', // Daman and Diu -> Gujarati
            DL: 'hi', // Delhi -> Hindi
            GA: 'ko', // Goa -> Konkani
            GJ: 'gu', // Gujarat -> Gujarati
            HP: 'hi', // Himachal Pradesh -> Hindi
            HR: 'hi', // Haryana -> Hindi
            JH: 'hi', // Jharkhand -> Hindi
            JK: 'ur', // Jammu and Kashmir -> Urdu
            KA: 'kn', // Karnataka -> Kannada
            KL: 'ml', // Kerala -> Malayalam
            LD: 'ml', // Lakshadweep -> Malayalam
            MH: 'mr', // Maharashtra -> Marathi
            ML: 'en', // Meghalaya -> English
            MN: 'hi', // Manipur -> Hindi
            MP: 'hi', // Madhya Pradesh -> Hindi
            MZ: 'hi', // Mizoram -> Hindi
            NL: 'en', // Nagaland -> English
            OR: 'or', // Odisha -> Odia
            PB: 'pa', // Punjab -> Punjabi
            PY: 'ta', // Puducherry -> Tamil
            RJ: 'hi', // Rajasthan -> Hindi
            SK: 'ne', // Sikkim -> Nepali
            TN: 'ta', // Tamil Nadu -> Tamil
            TS: 'te', // Telangana -> Telugu
            TR: 'hi', // Tripura -> Hindi
            UP: 'hi', // Uttar Pradesh -> Hindi
            UK: 'hi', // Uttarakhand -> Hindi
            WB: 'bn', // West Bengal -> Bengali
          },
        };
        try {
          const data = await fetchGeolocationData();
          const { latitude, longitude } = data;
          if (!latitude && !longitude) {
            callback('en');
            localStorage.setItem(LANGUAGE_LOCATION_MODEL, false);
            localStorage.setItem(DETECTED_LANG, false);
          } else {
            const stateCode = await fetchStateCode(latitude, longitude);
            if (stateCode && languageMap['IN'][stateCode]) {
              const detectedLanguage = languageMap['IN'][stateCode];
              callback(detectedLanguage);
              localStorage.setItem(DETECTED_LANG, true);
              localStorage.setItem(LANGUAGE_LOCATION_MODEL, true);
            } else {
              callback('en');
              localStorage.setItem(LANGUAGE_LOCATION_MODEL, false);
              localStorage.setItem(DETECTED_LANG, false);
            }
          }
        } catch (error) {
          localStorage.setItem(LANGUAGE_LOCATION_MODEL, false);
          localStorage.setItem(DETECTED_LANG, false);
          callback('en');
        }
      } else if (localStorage.getItem(DETECTED_LANG) == 'false') {
        localStorage.setItem(LANGUAGE_LOCATION_MODEL, false);
        callback(sessionStorage.getItem(LANGUAGE_KEY_SESSION));
      }
    }
  },
  init: () => {},
  cacheUserLanguage: (lng) => {
    const storageKey = QUERY_KEY;
    if (typeof document !== 'undefined') {
      document.cookie = `${storageKey}=${lng}`;
    }
  },
};

i18next
  .use(HttpBackend)
  .use(initReactI18next)
  .use(locationBasedDetector)
  .init({
    detection: {
      order: ['locationBasedDetector'],
    },
    backend: {
      loadPath: '/locales/{{lng}}/common.json',
    },
    fallbackLng: 'en',
    react: {
      useSuspense: false,
    },
  });

export default i18next;
