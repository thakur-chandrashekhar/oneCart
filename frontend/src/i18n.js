import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      nav: {
        home: "HOME",
        collections: "COLLECTIONS",
        about: "ABOUT",
        contact: "CONTACT",
        searchPlaceholder: "Search products, categories, styles...",
        logout: "LogOut",
        login: "Login",
        orders: "Orders"
      },
      home: {
        title1: "Discover the Best of Bold Fashion",
        subtitle1: "Step Into Style — New Arrivals Dropping This Season!",
        title2: "Tried, Tested, Loved",
        subtitle2: "Discover Our All-Time Best Sellers.",
        explore: "EXPLORE COLLECTIONS",
        slide1_t1: "30% OFF Limited Offer",
        slide1_t2: "Style that Inspires",
        slide2_t1: "Discover the Best of Bold Fashion",
        slide2_t2: "Limited Time Only!",
        slide3_t1: "Explore Our Best Collection",
        slide3_t2: "Shop Now!",
        slide4_t1: "Choose your Perfect Fashion Fit",
        slide4_t2: "Now on Sale!"
      },
      policy: {
        title: "OUR POLICY",
        subtitle: "Customer-Friendly Policies — Committed to Your Satisfaction.",
        exchangeTitle: "Easy Exchange Policy",
        exchangeText: "Exchange Made Easy — Quick, Simple, and Friendly Process.",
        returnTitle: "7 Days Return Policy",
        returnText: "Shop with Confidence — 7 Days Easy Return Guarantee.",
        supportTitle: "Best Customer Support",
        supportText: "Trusted Customer Support — Your Satisfaction Is Our Priority."
      },
      newsletter: {
        title: "Subscribe now & get 20% off",
        desc: "Subscribe now and enjoy exclusive savings, special deals, and early access to new collections.",
        placeholder: "Enter Your Email",
        button: "Subscribe"
      },
      footer: {
        company: "COMPANY",
        getInTouch: "GET IN TOUCH",
        desc: "OneCart is your all-in-one online shopping destination, offering top-quality products, unbeatable deals, and fast delivery—all backed by trusted service designed to make your life easier every day."
      }
    }
  },
  hi: {
    translation: {
      nav: {
        home: "होम",
        collections: "कलेक्शन",
        about: "हमारे बारे में",
        contact: "संपर्क करें",
        searchPlaceholder: "उत्पाद, श्रेणियां, शैलियाँ खोजें...",
        logout: "लॉगआउट",
        login: "लॉगिन",
        orders: "ऑर्डर सूची"
      },
      home: {
        title1: "बोल्ड फैशन के सर्वश्रेष्ठ खोजें",
        subtitle1: "स्टाइल में कदम रखें — इस सीज़न के नए आगमन!",
        title2: "परखा हुआ, आजमाया हुआ, पसंदीदा",
        subtitle2: "हमारे सदाबहार बेस्ट सेलर्स खोजें।",
        explore: "कलेक्शन देखें",
        slide1_t1: "30% छूट सीमित समय के लिए",
        slide1_t2: "शैली जो प्रेरित करे",
        slide2_t1: "बोल्ड फैशन के सर्वश्रेष्ठ खोजें",
        slide2_t2: "केवल सीमित समय के लिए!",
        slide3_t1: "हमारे सर्वश्रेष्ठ कलेक्शन देखें",
        slide3_t2: "अभी खरीदें!",
        slide4_t1: "अपने लिए सही फैशन फिट चुनें",
        slide4_t2: "अब सेल पर!"
      },
      policy: {
        title: "हमारी नीतियां",
        subtitle: "ग्राहक-अनुकूल नीतियां — आपकी संतुष्टि के लिए प्रतिबद्ध।",
        exchangeTitle: "आसान एक्सचेंज नीति",
        exchangeText: "एक्सचेंज हुआ आसान — त्वरित, सरल और ग्राहक-अनुकूल प्रक्रिया।",
        returnTitle: "7 दिनों की वापसी नीति",
        returnText: "विश्वास के साथ खरीदारी करें — 7 दिनों की आसान वापसी गारंटी।",
        supportTitle: "सर्वश्रेष्ठ ग्राहक सहायता",
        supportText: "भरोसेमंद ग्राहक सहायता — आपकी संतुष्टि हमारी प्राथमिकता है।"
      },
      newsletter: {
        title: "अभी सब्सक्राइब करें और 20% की छूट पाएं",
        desc: "अभी सब्सक्राइब करें और विशेष बचत, खास डील्स और नए कलेक्शन्स तक जल्दी पहुंच का आनंद लें।",
        placeholder: "अपना ईमेल दर्ज करें",
        button: "सब्सक्राइब"
      },
      footer: {
        company: "कंपनी",
        getInTouch: "संपर्क सूत्र",
        desc: "वनकार्ट आपका ऑल-इन-વન ऑनलाइन शॉपिंग गंतव्य है, जो सर्वोत्तम गुणवत्ता वाले उत्पाद, बेजोड़ डील्स और तेज़ डिलीवरी प्रदान करता है—जो हर दिन आपके जीवन को आसान बनाने के लिए डिज़ाइन की गई है।"
      }
    }
  },
  gu: {
    translation: {
      nav: {
        home: "હોમ",
        collections: "કલેક્શન",
        about: "અમારા વિશે",
        contact: "સંપર્ક કરો",
        searchPlaceholder: "પ્રોડક્ટ્સ, શ્રેણીઓ, શૈલીઓ શોધો...",
        logout: "લોગઆઉટ",
        login: "લોગિન",
        orders: "ઓર્ડર યાદી"
      },
      home: {
        title1: "બોલ્ડ ફેશનના શ્રેષ્ઠ શોધો",
        subtitle1: "સ્ટાઇલમાં કદમ મૂકો — આ સીઝનનું નવું આગમન!",
        title2: "ચકાસાયેલ, અજમાવેલ, મનપસંદ",
        subtitle2: "અમારા સદાબહાર બેસ્ટ સેલર્સ શોધો.",
        explore: "કલેક્શન જુઓ",
        slide1_t1: "30% ડિસ્કાઉન્ટ મર્યાદિત સમય માટે",
        slide1_t2: "શૈલી જે પ્રેરણા આપે",
        slide2_t1: "બોલ્ડ ફેશનના શ્રેષ્ઠ શોધો",
        slide2_t2: "માત્ર મર્યાદિત સમય માટે!",
        slide3_t1: "અમારા શ્રેષ્ઠ કલેક્શન જુઓ",
        slide3_t2: "હમણાં ખરીદો!",
        slide4_t1: "તમારા માટે યોગ્ય ફેશન ફીટ પસંદ કરો",
        slide4_t2: "હવે સેલ પર!"
      },
      policy: {
        title: "અમારી નીતિઓ",
        subtitle: "ગ્રાહક-અનુકૂળ નીતિઓ — તમારી સંતોષ માટે પ્રતિબદ્ધ.",
        exchangeTitle: "સરળ એક્સચેન્જ પોલિસી",
        exchangeText: "એક્સચેન્જ બન્યું સરળ — ઝડપી, સરળ અને ગ્રાહક-અનુકૂળ પ્રક્રિયા.",
        returnTitle: "7 દિવસની રિટર્ન પોલિસી",
        returnText: "વિશ્વાસ સાથે ખરીદી કરો — 7 દિવસની સરળ રિટર્ન ગેરંટી.",
        supportTitle: "શ્રેષ્ઠ ગ્રાહક સપોર્ટ",
        supportText: "વિશ્વસનીય ગ્રાહક સપોર્ટ — તમારી સંતોષ એ અમારી પ્રાથમિકતા છે."
      },
      newsletter: {
        title: "હમણાં જ સબ્સ્ક્રાઇબ કરો અને 20% ડિસ્કાઉન્ટ મેળવો",
        desc: "હમણાં જ સબ્સ્ક્રાઇબ કરો અને વિશિષ્ટ બચત, ખાસ ડીલ્સ અને નવા કલેક્શનની વહેલી ઍક્સેસનો આનંદ લો.",
        placeholder: "તમારું ઇમેઇલ દાખલ કરો",
        button: "સબ્સ્ક્રાઇબ"
      },
      footer: {
        company: "કંપની",
        getInTouch: "સંપર્ક સૂત્ર",
        desc: "વનકાર્ટ એ તમારું ઓલ-ઇન-વન ઓનલાઇન શોપિંગ ડેસ્ટિનેશન છે, જે સર્વોત્તમ ગુણવત્તાવાળી પ્રોડક્ટ્સ, અજોડ ડીલ્સ અને ઝડપી ડિલિવરી આપે છે—જે તમારા જીવનને દરરોજ સરળ બનાવવા માટે ડિઝાઇન કરવામાં આવી છે."
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'en', // Default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false // react already safes from xss
    }
  });

export default i18n;
