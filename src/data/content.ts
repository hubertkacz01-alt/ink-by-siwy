// ============================================================
// CONTENT CONFIG — Edit everything here to update the site
// ============================================================

export const SITE = {
  brandName: 'Ink by Siwy',
  artistName: 'Siwy',
  fullName: 'Karol Krupa',
  tagline: 'Anime & Manga Tattoo Artist',
  location: 'Warszawa',
  studio: '@77inktattoo2',
  instagram: 'https://www.instagram.com/ink_by_siwy/',
  instagramHandle: '@ink_by_siwy',
  messengerHref: 'https://m.me/ink_by_siwy',
  messengerHandle: 'ink_by_siwy',
  phone: '530 618 738',
  phoneHref: 'tel:+48530618738',
  email: 'k.krupa423@gmail.com',
  emailHref: 'mailto:k.krupa423@gmail.com',
}

export const HERO = {
  headline: ['Tatuaże anime', 'i manga,', 'które wyglądają', 'jak kadr', 'z finałowej walki'],
  headlineHighlight: [0, 3], // indices of lines that get orange color
  subheadline:
    'Kolorowe projekty inspirowane Twoimi ulubionymi bohaterami — wykonane z mocnym kolorem, czystą kreską i kompozycją dopasowaną do ciała.',
  ctaPrimary: 'Wyślij pomysł na tatuaż',
  ctaSecondary: 'Zobacz prace',
  trustPills: ['Warszawa', 'Tatuaże anime & manga', 'Kolorowe projekty', 'Zapisy przez DM'],
  badge: 'Anime Tattoo Artist / Warsaw',
  // Replace with the path to the hero photo (e.g. /images/hero-tattoo.jpg)
  heroImage: '/images/hero-tattoo.jpg',
}

export const STATS = [
  { value: '258', label: 'Postów', unit: '', accent: 'orange' as const },
  { value: '1000+', label: 'Obserwujących', unit: '', accent: 'blue' as const },
  { value: 'WA', label: 'Warszawa', unit: '', accent: 'orange' as const },
  { value: '100%', label: 'Kolor & energia', unit: '', accent: 'gold' as const },
]

// ============================================================
// GALLERY — Replace src with real tattoo photo paths
// Images should be placed in /public/images/
// ============================================================
export const GALLERY_ITEMS = [
  { id: 1, src: '/images/tattoo-1.jpg', category: 'Anime', alt: 'Tatuaż anime' },
  { id: 2, src: '/images/tattoo-2.jpg', category: 'Manga', alt: 'Tatuaż manga' },
  { id: 3, src: '/images/tattoo-3.jpg', category: 'Kolor', alt: 'Kolorowy tatuaż' },
  { id: 4, src: '/images/tattoo-4.jpg', category: 'Postać', alt: 'Tatuaż postać' },
  { id: 5, src: '/images/tattoo-5.jpg', category: 'Cover', alt: 'Tatuaż cover-up' },
  { id: 6, src: '/images/tattoo-6.jpg', category: 'Anime', alt: 'Tatuaż anime 2' },
  { id: 7, src: '/images/tattoo-7.jpg', category: 'Flash', alt: 'Flash tatuaż' },
  { id: 8, src: '/images/tattoo-8.jpg', category: 'Kolor', alt: 'Kolorowy tatuaż 2' },
  { id: 9, src: '/images/tattoo-9.jpg', category: 'Manga', alt: 'Tatuaż manga 2' },
  { id: 10, src: '/images/tattoo-10.jpg', category: 'Postać', alt: 'Tatuaż postać 2' },
  { id: 11, src: '/images/tattoo-11.jpg', category: 'Anime', alt: 'Tatuaż anime 3' },
  { id: 12, src: '/images/tattoo-12.jpg', category: 'Kolor', alt: 'Kolorowy tatuaż 3' },
]

export const GALLERY_FILTERS = ['Wszystkie', 'Anime', 'Manga', 'Kolor', 'Cover', 'Flash'] as const

export const BOOKING = {
  title: 'Jak zapisać się na tatuaż?',
  subtitle: 'Rezerwacja',
  intro: 'Aby sprawnie ustalić termin i wstępną wycenę, wyślij w jednej wiadomości:',
  note: 'Siwy odpowiada w wolnych chwilach między sesjami, więc najlepiej od razu wysłać komplet informacji.',
  cta: 'Wyślij wiadomość z pomysłem',
  steps: [
    {
      number: '01',
      title: 'Motyw lub postać',
      description: 'Najlepiej dołącz zdjęcie, inspirację albo konkretną scenę lub postać.',
    },
    {
      number: '02',
      title: 'Przybliżona wielkość w cm',
      description: 'Napisz, jak duży ma być tatuaż — nawet orientacyjnie.',
    },
    {
      number: '03',
      title: 'Miejsce na ciele',
      description: 'Podaj część ciała, na której chcesz wykonać projekt.',
    },
  ],
}

export const WHY_SIWY = {
  title: 'Dlaczego warto zrobić anime tattoo u Siwego?',
  subtitle: 'Dlaczego Siwy',
  cards: [
    {
      icon: '◈',
      title: 'Mocny kolor i kontrast',
      description: 'Tatuaże, które nie bledną w tłumie — żywy kolor i pewna kreska.',
    },
    {
      icon: '◉',
      title: 'Kompozycja pod ciało',
      description: 'Projekt żyje z formą ciała, a nie przeciwko niej.',
    },
    {
      icon: '◆',
      title: 'Klimat anime bez przypadkowości',
      description: 'Każdy projekt ma swój charakter i przemyślaną intencję.',
    },
    {
      icon: '▣',
      title: 'Czysta kreska i czytelny projekt',
      description: 'Detale, które zachowają jakość przez długie lata.',
    },
    {
      icon: '◇',
      title: 'Konsultacja przed terminem',
      description: 'Omawiamy pomysł zanim padnie pierwsze kłucie igły.',
    },
    {
      icon: '◈',
      title: 'Tatuaż pod konkretny motyw',
      description: 'Nie generyki — projekty tworzone z myślą o Twoim bohaterze.',
    },
  ],
}

export const STYLE_SECTION = {
  title: 'Styl: kolor, energia, manga vibe',
  subtitle: 'Styl pracy',
  description:
    'Siwy specjalizuje się w ekspresyjnych, kolorowych tatuażach inspirowanych anime i mangą. Każdy projekt to mix dynamicznej kompozycji, mocnego koloru i klimatu, który znasz z ulubionych serii.',
  tags: [
    'Postacie anime',
    'Kadry manga',
    'Dynamiczne kompozycje',
    'Kolorowe projekty',
    'Motywy fanowskie',
    'Projekty pod konkretną część ciała',
  ],
}

// ============================================================
// REVIEWS — Replace these with real Google reviews
// Source: Google Business Profile reviews for Ink by Siwy
// ============================================================
export const REVIEWS = [
  {
    name: 'Tutaj wklej imię klienta',
    rating: 5,
    text: 'Tutaj wklej prawdziwą opinię z Google Business Profile. Zastąp ten tekst i imię autora rzeczywistą recenzją klienta.',
    date: '2024',
  },
  {
    name: 'Tutaj wklej imię klienta',
    rating: 5,
    text: 'Tutaj wklej prawdziwą opinię z Google Business Profile. Zastąp ten tekst i imię autora rzeczywistą recenzją klienta.',
    date: '2024',
  },
  {
    name: 'Tutaj wklej imię klienta',
    rating: 5,
    text: 'Tutaj wklej prawdziwą opinię z Google Business Profile. Zastąp ten tekst i imię autora rzeczywistą recenzją klienta.',
    date: '2024',
  },
]

export const FAQ_ITEMS = [
  {
    question: 'Jak najlepiej zgłosić pomysł na tatuaż?',
    answer:
      'Wyślij jedną wiadomość z motywem lub postacią, inspiracją (zdjęcie, opis sceny), wielkością w cm i miejscem na ciele. Dzięki temu Siwy może od razu ocenić projekt i zaproponować termin.',
  },
  {
    question: 'Czy mogę wysłać kilka inspiracji?',
    answer:
      'Tak, najlepiej wysłać kilka zdjęć lub opis klimatu, żeby łatwiej dobrać kompozycję i styl odpowiedni dla Twojego motywu.',
  },
  {
    question: 'Czy robione są tatuaże kolorowe?',
    answer:
      'Tak — specjalizacją Siwego są kolorowe tatuaże anime i manga. Mocny kolor i wyrazisty kontrast to znak rozpoznawczy tych projektów.',
  },
  {
    question: 'Gdzie znajduje się studio?',
    answer:
      'Warszawa, studio @77inktattoo2. Szczegóły dotyczące adresu i godzin sesji przekazywane są po ustaleniu terminu.',
  },
  {
    question: 'Czy mogę zapytać o wycenę przed terminem?',
    answer:
      'Tak, ale do wstępnej wyceny potrzebne są trzy informacje: motyw, przybliżona wielkość w cm oraz miejsce na ciele. Im dokładniejszy opis, tym precyzyjniejsza wycena.',
  },
]

export const CONTACT = {
  title: 'Masz pomysł na dziarę?',
  subtitle: 'Kontakt',
  description:
    'Wyślij Siwemu motyw, wielkość i miejsce na ciele — dostaniesz odpowiedź, gdy będzie wolna chwila między sesjami.',
  primaryCta: 'Zapisz się przez Instagram',
  secondaryCta: 'Wyślij e-mail',
}
