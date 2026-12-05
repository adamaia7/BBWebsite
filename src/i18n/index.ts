// საიტის ყველა ტექსტი ორ ენაზე. ახალი ენის დასამატებლად: დაამატე ობიექტი `dict`-ში
// და გვერდი src/pages/<ენა>/index.astro.
// შენიშვნა: ციფრები, პროექტები და შეფასებები სატესტოა (იხ. README).

export type Lang = 'ka' | 'en';
export const LANGS: Lang[] = ['ka', 'en'];

const ka = {
  meta: {
    title: 'მშენებლობა და რემონტი თბილისში | BAU BILD',
    description:
      'BAU BILD სამშენებლო კომპანიაა თბილისში: სახლის მშენებლობა, ბინის, სახლის და ოფისის რემონტი, კომერციული ობიექტები, სახურავი და ფასადი. პროექტიდან ჩაბარებამდე.',
  },
  tagline: 'მშენებლობა · რემონტი',
  taglineA: 'მშენებლობა',
  taglineB: 'რემონტი',
  nav: {
    label: 'მთავარი მენიუ',
    footerLabel: 'ქვედა მენიუ',
    menu: 'მენიუ',
    close: 'დახურვა',
    services: 'სერვისები',
    projects: 'პროექტები',
    about: 'ჩვენ შესახებ',
    reviews: 'შეფასებები',
    contact: 'კონტაქტი',
    guides: 'რჩევები',
  },
  themeToDark: 'მუქ თემაზე გადართვა',
  themeToLight: 'ღია თემაზე გადართვა',
  langLabel: 'ენა',
  skip: 'მთავარ შინაარსზე გადასვლა',
  call: 'დარეკვა',
  hero: {
    // h1 საძიებო ფრაზით; სლოგანი ვიზუალურად დიდი რჩება
    h1: 'მშენებლობა და რემონტი თბილისში',
    title: 'ვაშენებთ და ვარემონტებთ, ზუსტად და დროულად',
    lead: 'სრული ციკლი ერთ გუნდში: კარკასი, სახურავი, ფასადი და ინტერიერი, პროექტიდან გასაღების ჩაბარებამდე.',
    cta: 'უფასო შეფასება',
    link: 'ჩვენი პროექტები',
  },
  more: 'ვრცლად',
  services: {
    title: 'ვაშენებთ ნულიდან ბოლომდე',
    items: [
      { title: 'საცხოვრებელი სახლები', sub: 'კერძო სახლები და აგარაკები' },
      { title: 'კომერციული ობიექტები', sub: 'ოფისები, აფთიაქები, მაღაზიები, ბენზინგასამართი სადგურები' },
      { title: 'საგანმანათლებლო ობიექტები', sub: 'სკოლები და საბავშვო ბაღები' },
      { title: 'ფასადი და სახურავი', sub: 'მოწყობა, შეკეთება და განახლება' },
      { title: 'რემონტი და ინტერიერი', sub: 'შავი კარკასიდან მზა ინტერიერამდე' },
    ],
  },
  projects: {
    title: 'შერჩეული პროექტები',
    all: 'ყველა პროექტი',
    items: [
      { service: 1, name: 'აფთიაქი, საბურთალო', meta: 'თბილისი · 320 მ² · 2025', image: 'images/project-pharmacy.jpg' },
      { service: 0, name: 'კერძო სახლი, წყნეთი', meta: 'წყნეთი · 240 მ² · 2024', image: '' },
      { service: 2, name: 'საბავშვო ბაღი, ვაკე', meta: 'თბილისი · 680 მ² · 2024', image: '' },
    ],
  },
  stats: {
    label: 'ციფრებში',
    items: [
      { big: '12', small: 'წელი გამოცდილება' },
      { big: '85+', small: 'დასრულებული პროექტი' },
      { big: '40 000 მ²', small: 'აშენებული და გარემონტებული ფართი' },
      { big: '5 წელი', small: 'გარანტია სამუშაოზე' },
    ],
  },
  about: {
    title: 'ერთი კომპანია, ერთი პასუხისმგებლობა',
    text: 'პროექტს ვიღებთ ნულიდან და ბოლომდე მივყავართ: საძირკველი, კარკასი, სახურავი, ფასადი, ინტერიერი. დამკვეთს ერთი კონტაქტი ჰყავს მთელი პროცესის განმავლობაში. 12 წელია ვმუშაობთ თბილისსა და მის შემოგარენში.',
    photo: 'BAU BILD-ის გუნდი სამშენებლო ობიექტზე',
    link: 'კომპანიის შესახებ',
  },
  process: {
    eyebrow: 'როგორ ვმუშაობთ',
    title: 'ოთხი ეტაპი',
    steps: [
      { title: 'კონსულტაცია', text: 'გვიყვებით, რა გჭირდებათ. ვსაუბრობთ ვადებსა და ბიუჯეტზე.' },
      { title: 'შეფასება', text: 'ვნახულობთ ობიექტს და გიმზადებთ ხარჯთაღრიცხვას.' },
      { title: 'შესრულება', text: 'ვმუშაობთ შეთანხმებული გეგმით და გაცნობებთ ყოველ ეტაპს.' },
      { title: 'ჩაბარება', text: 'ერთად ვამოწმებთ შედეგს და გადმოგცემთ ობიექტს.' },
    ],
  },
  reviews: {
    title: 'კლიენტების შეფასებები',
    items: [
      {
        quote: 'აფთიაქი ოთხ თვეში აგვიშენეს, ზუსტად შეთანხმებული ვადით. ყოველ ეტაპს წინასწარ გვიხსნიდნენ და ბიუჯეტი არ შეცვლილა.',
        name: 'ნინო კ.',
        meta: 'კომერციული · თბილისი',
      },
      {
        quote: 'შავი კარკასის სახლი ვიყიდეთ და სრულად მზა მივიღეთ. სახურავიდან ინტერიერამდე ყველაფერი ერთმა გუნდმა გააკეთა.',
        name: 'გიორგი მ.',
        meta: 'საცხოვრებელი · წყნეთი',
      },
      {
        quote: 'საბავშვო ბაღი სასწავლო წლის დაწყებამდე ჩაგვაბარეს. სუფთა სამუშაო და ყოველთვის ხელმისაწვდომი გუნდი.',
        name: 'თამარ ბ.',
        meta: 'საგანმანათლებლო · თბილისი',
      },
    ],
  },
  contact: {
    title: 'მოითხოვეთ უფასო შეფასება',
    text: 'მოგვწერეთ, რა გჭირდებათ. დაგირეკავთ, დავაზუსტებთ დეტალებს და მოგიმზადებთ შეფასებას. შეფასება უფასოა და არაფერს გავალდებულებთ.',
    phone: 'ტელეფონი',
    email: 'ელფოსტა',
    area: 'მომსახურების არე',
    areaValue: 'თბილისი და მთელი საქართველო',
    hours: 'სამუშაო საათები',
    hoursValue: 'ორშ–შაბ, 09:00–19:00',
    messengers: 'WhatsApp · Viber',
    form: {
      name: 'სახელი',
      type: 'სამუშაოს ტიპი',
      choose: 'აირჩიეთ',
      other: 'სხვა',
      location: 'ქალაქი ან უბანი',
      locationHint: 'მაგ. თბილისი, საბურთალო',
      size: 'დაახლოებითი ფართი, მ²',
      message: 'მოკლედ აღწერეთ სამუშაო',
      messageHint: 'მაგ. ოროთახიანი ბინის სრული რემონტი, ახალ კორპუსში',
      send: 'შეფასების მოთხოვნა',
      sending: 'იგზავნება...',
      orWhatsapp: 'ან გაგზავნეთ WhatsApp-ით',
      success: 'მადლობა! მოთხოვნა მიღებულია. მალე დაგირეკავთ.',
      error: 'მოთხოვნა ვერ გაიგზავნა. დააჭირეთ „ან გაგზავნეთ WhatsApp-ით“ ან დაგვირეკეთ.',
      required: 'სავალდებულო',
      subject: 'უფასო შეფასების მოთხოვნა საიტიდან',
      waIntro: 'გამარჯობა! მინდა უფასო შეფასება.',
    },
    waGreeting: 'გამარჯობა! მაინტერესებს მშენებლობა / რემონტი.',
  },
  footer: {
    social: 'სოციალური ქსელები',
    rights: '© 2026 BAU BILD. ყველა უფლება დაცულია.',
  },
  notFound: {
    title: 'გვერდი ვერ მოიძებნა',
    text: 'ასეთი გვერდი არ არსებობს ან გადატანილია.',
    back: 'მთავარ გვერდზე დაბრუნება',
  },
};

export type Dict = typeof ka;

const en: Dict = {
  meta: {
    title: 'Construction Company and Local Builders in Tbilisi | BAU BILD',
    description:
      'BAU BILD are local builders in Tbilisi, Georgia: a construction and renovation company for houses, commercial buildings, roofs, facades and interiors, from design to handover.',
  },
  tagline: 'CONSTRUCTION · RENOVATION',
  taglineA: 'CONSTRUCTION',
  taglineB: 'RENOVATION',
  nav: {
    label: 'Main menu',
    footerLabel: 'Footer menu',
    menu: 'Menu',
    close: 'Close',
    services: 'Services',
    projects: 'Projects',
    about: 'About',
    reviews: 'Reviews',
    contact: 'Contact',
    guides: 'Guides',
  },
  themeToDark: 'Switch to dark theme',
  themeToLight: 'Switch to light theme',
  langLabel: 'Language',
  skip: 'Skip to main content',
  call: 'Call',
  hero: {
    h1: 'Construction and renovation in Tbilisi',
    title: 'We build and renovate, precisely and on time',
    lead: 'The full cycle in one team: structure, roof, facade and interior, from design to handover.',
    cta: 'Free estimate',
    link: 'Our projects',
  },
  more: 'Learn more',
  services: {
    title: 'We build from the ground up',
    items: [
      { title: 'Residential', sub: 'Private houses and country homes' },
      { title: 'Commercial', sub: 'Pharmacies, shops and petrol stations' },
      { title: 'Education', sub: 'Schools and kindergartens' },
      { title: 'Facades and roofing', sub: 'Installation, repair and renewal' },
      { title: 'Renovation and interiors', sub: 'From bare shell to finished interior' },
    ],
  },
  projects: {
    title: 'Selected projects',
    all: 'All projects',
    items: [
      { service: 1, name: 'Pharmacy, Saburtalo', meta: 'Tbilisi · 320 m² · 2025', image: 'images/project-pharmacy.jpg' },
      { service: 0, name: 'Private house, Tskneti', meta: 'Tskneti · 240 m² · 2024', image: '' },
      { service: 2, name: 'Kindergarten, Vake', meta: 'Tbilisi · 680 m² · 2024', image: '' },
    ],
  },
  stats: {
    label: 'In numbers',
    items: [
      { big: '12', small: 'years of experience' },
      { big: '85+', small: 'completed projects' },
      { big: '40,000 m²', small: 'built and renovated' },
      { big: '5 yrs', small: 'warranty on our work' },
    ],
  },
  about: {
    title: 'One company, one point of responsibility',
    text: 'We take a project from zero to completion: foundation, structure, roof, facade and interior. The client has one contact throughout the whole process. We have been working in Tbilisi and the surrounding area for 12 years.',
    photo: 'The BAU BILD team on a construction site',
    link: 'About the company',
  },
  process: {
    eyebrow: 'How we work',
    title: 'Four stages',
    steps: [
      { title: 'Consultation', text: 'You tell us what you need. We discuss timing and budget.' },
      { title: 'Estimate', text: 'We visit the site and prepare a cost estimate.' },
      { title: 'Execution', text: 'We work to the agreed plan and keep you updated at every stage.' },
      { title: 'Handover', text: 'We check the result together and hand the property over.' },
    ],
  },
  reviews: {
    title: 'What clients say',
    items: [
      {
        quote: 'They built our pharmacy in four months, exactly as agreed. Every stage was explained in advance and the budget did not change.',
        name: 'Nino K.',
        meta: 'Commercial · Tbilisi',
      },
      {
        quote: 'We bought a bare-shell house and received it fully finished. One team handled everything, from the roof to the interior.',
        name: 'Giorgi M.',
        meta: 'Residential · Tskneti',
      },
      {
        quote: 'The kindergarten opened on time for the school year. Clean work, and they were always reachable.',
        name: 'Tamar B.',
        meta: 'Education · Tbilisi',
      },
    ],
  },
  contact: {
    title: 'Request a free estimate',
    text: 'Tell us what you need. We will call you back, clarify the details and prepare an estimate. The estimate is free and there is no obligation.',
    phone: 'Phone',
    email: 'Email',
    area: 'Service area',
    areaValue: 'Tbilisi and all of Georgia',
    hours: 'Working hours',
    hoursValue: 'Mon–Sat, 09:00–19:00',
    messengers: 'WhatsApp · Viber',
    form: {
      name: 'Name',
      type: 'Type of work',
      choose: 'Select',
      other: 'Other',
      location: 'City or district',
      locationHint: 'e.g. Tbilisi, Saburtalo',
      size: 'Approximate area, m²',
      message: 'Briefly describe the job',
      messageHint: 'e.g. full renovation of a two-room flat in a new building',
      send: 'Request an estimate',
      sending: 'Sending...',
      orWhatsapp: 'or send it via WhatsApp',
      success: 'Thank you! Your request has been received. We will call you soon.',
      error: 'The request could not be sent. Tap "or send it via WhatsApp" or give us a call.',
      required: 'required',
      subject: 'Free estimate request from the website (EN)',
      waIntro: 'Hello! I would like a free estimate.',
    },
    waGreeting: 'Hello! I am interested in construction / renovation.',
  },
  footer: {
    social: 'Social media',
    rights: '© 2026 BAU BILD. All rights reserved.',
  },
  notFound: {
    title: 'Page not found',
    text: 'This page does not exist or has been moved.',
    back: 'Back to the home page',
  },
};

export const dict: Record<Lang, Dict> = { ka, en };

/** აბრუნებს ბმულს base path-ის გათვალისწინებით (მაგ. თუ საიტი ქვესაქაღალდეშია). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

export function homeUrl(lang: Lang): string {
  return lang === 'ka' ? url('') : url(`${lang}/`);
}
