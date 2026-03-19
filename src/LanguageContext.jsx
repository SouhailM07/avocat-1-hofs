import React, { createContext, useState, useContext, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('ar');
  const [dir, setDir] = useState('rtl');

  const translations = {
    ar: {
      nav: {
        home: 'الرئيسية',
        services: 'الخدمات',
        about: 'من نحن',
        testimonials: 'آراء العملاء',
        contact: 'اتصل بنا',
      },
      hero: {
        title: 'الأستاذ ماحي فارس',
        subtitle: 'محامي معتمد لدى محكمة بوفاريك و مجلس قضاء البليدة',
        description: 'خبرة قانونية موثوقة لخدمتكم في جميع القضايا القانونية، مع التزام كامل بالدقة والاحترافية.',
        cta_primary: 'احجز استشارة الآن',
        cta_secondary: 'اتصل بنا',
      },
      about: {
        title: 'من نحن',
        content: 'الأستاذ ماحي فارس، محامٍ محترف يقدم خدمات قانونية شاملة في بوفاريك والمناطق المجاورة، مع خبرة في الدفاع والاستشارات القانونية.',
      },
      services: {
        title: 'الخدمات القانونية',
        items: [
          'الاستشارات القانونية',
          'القضايا المدنية',
          'القضايا الجنائية',
          'القانون التجاري',
          'تمثيل أمام المحاكم',
        ],
      },
      coverage: {
        title: 'نطاق الخدمة',
        content: 'نقدم خدماتنا في بوفاريك والمناطق القريبة منها',
      },
      footer: {
        rights: 'جميع الحقوق محفوظة © 2024 الأستاذ ماحي فارس',
      }
    },
    fr: {
      nav: {
        home: 'Accueil',
        services: 'Services',
        about: 'À propos',
        testimonials: 'Témoignages',
        contact: 'Contact',
      },
      hero: {
        title: 'Maître Mahi Fares',
        subtitle: 'Avocat agréé près le tribunal de Boufarik et la cour de Blida',
        description: 'Expertise juridique fiable à votre service pour toutes vos affaires juridiques, avec un engagement total envers la rigueur et le professionnalisme.',
        cta_primary: 'Prendre rendez-vous',
        cta_secondary: 'Contactez-nous',
      },
      about: {
        title: 'À propos de nous',
        content: 'Maître Mahi Fares est un avocat professionnel offrant des services juridiques complets à Boufarik et ses environs, spécialisé dans la défense et le conseil juridique.',
      },
      services: {
        title: 'Services Juridiques',
        items: [
          'Conseil Juridique',
          'Affaires Civiles',
          'Affaires Pénales',
          'Droit Commercial',
          'Représentation devant les tribunaux',
        ],
      },
      coverage: {
        title: 'Zone de Service',
        content: 'Nous offrons nos services à Boufarik et dans les régions avoisinantes.',
      },
      footer: {
        rights: 'Tous droits réservés © 2024 Maître Mahi Fares',
      }
    }
  };

  const toggleLanguage = () => {
    const newLang = lang === 'ar' ? 'fr' : 'ar';
    setLang(newLang);
    setDir(newLang === 'ar' ? 'rtl' : 'ltr');
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  return (
    <LanguageContext.Provider value={{ lang, dir, toggleLanguage, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
};
