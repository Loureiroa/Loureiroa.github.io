// Data that is the same in both languages: contact details, profile URLs,
// project links and CV files. Text visible on the page lives in pt.ts and en.ts.
//
// Values starting with "{{PREENCHER" are placeholders. They show up highlighted
// in `npm run dev`, are left out of the production build and are listed as
// warnings when you run `npm run build`.

export const person = {
  name: 'Arthur Loureiro',
  email: 'contato.loureiroa@gmail.com',
  // Used in the structured data (JSON-LD) that search engines read.
  university: 'Universidade Veiga de Almeida',
  company: 'Aurum Labs',
};

/** Social profiles, in display order. `icon` is an Iconify id (Tabler, MIT licence). */
export const profiles = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/loureiro09/',
    icon: 'tabler:brand-linkedin',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/Loureiroa',
    icon: 'tabler:brand-github',
  },
];

/** Files in public/cv/. */
export const cvFiles = {
  pt: 'cv/cv-pt.pdf',
  en: 'cv/cv-en.pdf',
};

export const projectLinks = {
  // The capstone repository is private, so the card says so instead of linking.
  cryptoDataLake: {
    github: 'https://github.com/Loureiroa/crypto-data-lake',
  },
  weatherEtl: {
    github: 'https://github.com/Loureiroa/Weather_ETL',
  },
};

/** Data analysis portfolio on Maven Showcase: the profile and one page per project. */
export const analyticsLinks = {
  profile: 'https://mavenshowcase.com/profile/484193f0-0011-703b-17a2-e87d924549a9',
  coffeeShop: 'https://mavenshowcase.com/project/19869',
  toyStores: 'https://mavenshowcase.com/project/19780',
  harryPotter: 'https://mavenshowcase.com/project/22156',
  restaurant: 'https://mavenshowcase.com/project/22599',
};
