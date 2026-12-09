export interface Puppy {
  id: string;
  name: string;
  breed: 'Toy Poodle' | 'Miniature Poodle';
  gender: 'Male' | 'Female';
  color: string;
  ageWeeks: number;
  dob: string;
  estAdultWeight: string;
  currentWeight: string;
  price: number;
  deposit: number;
  status: 'Available' | 'Reserved' | 'Adopted';
  tag: string;
  image: string;
  dam: string;
  sire: string;
  temperament: string[];
  description: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  location: string;
  puppy: string;
}

export const PUPPIES: Puppy[] = [
  {
    id: 'poodle-01',
    name: 'Franck',
    breed: 'Toy Poodle',
    gender: 'Male',
    color: 'Rich Red / Mahogany',
    ageWeeks: 9,
    dob: 'October 1, 2026',
    estAdultWeight: '4.5 - 5.5 lbs',
    currentWeight: '2.1 lbs',
    price: 700,
    deposit: 200,
    status: 'Available',
    tag: 'Ready Now',
    image: '/assets/aistudio/-4954266530405354536_121_d258ed7a.jpg',
    dam: 'Ch. Amber Blossom (OFA Clear)',
    sire: 'Red Velvet Prince (Embark Clear)',
    temperament: ['Affectionate', 'Playful', 'Lap Puppy', 'Smart'],
    description:
      'Franck is an absolute darling with a rich mahogany red coat that does not fade. Raised under Early Neurological Stimulation (ENS) protocols, he is exceptionally confident, loves cuddling, and is already showing great aptitude for house training.',
  },
  {
    id: 'poodle-02',
    name: 'Dani',
    breed: 'Miniature Poodle',
    gender: 'Female',
    color: 'Apricot',
    ageWeeks: 10,
    dob: 'September 24, 2026',
    estAdultWeight: '12 - 14 lbs',
    currentWeight: '3.8 lbs',
    price: 700,
    deposit: 200,
    status: 'Available',
    tag: 'Ready Now',
    image: '/assets/aistudio/-4954266530405354547_121_9c621f8f.jpg',
    dam: 'Golden Sunshine Duchess',
    sire: 'Summit Creek Maestro',
    temperament: ['Athletic', 'Eager to Please', 'Gentle', 'Social'],
    description:
      'Dani is a stunning miniature poodle girl with an outgoing, joyful personality. She has been introduced to grooming clippers, car rides, and children. Excellent candidate for agility or emotional support work.',
  },
  {
    id: 'poodle-03',
    name: 'Zilla',
    breed: 'Toy Poodle',
    gender: 'Male',
    color: 'Chocolate Brown',
    ageWeeks: 8,
    dob: 'October 8, 2026',
    estAdultWeight: '4 - 5 lbs',
    currentWeight: '1.9 lbs',
    price: 700,
    deposit: 200,
    status: 'Available',
    tag: 'Rare Color',
    image: '/assets/aistudio/-4954266530405354523_121_2b9b74b2.jpg',
    dam: 'Midnight Velvet Rose',
    sire: 'Cocoa Sterling Prince',
    temperament: ['Clever', 'Quiet', 'Cuddle Bug', 'Alert'],
    description:
      'Zilla is a breathtaking chocolate toy poodle with thick, plush curls and warm amber eyes. He is tiny, exquisite, and possesses a serene temperament. Vet checked with pristine health certificates.',
  },
  {
    id: 'poodle-04',
    name: 'Henry',
    breed: 'Miniature Poodle',
    gender: 'Male',
    color: 'Golden Apricot',
    ageWeeks: 11,
    dob: 'September 17, 2026',
    estAdultWeight: '13 - 15 lbs',
    currentWeight: '4.2 lbs',
    price: 700,
    deposit: 200,
    status: 'Available',
    tag: 'Ready Now',
    image: '/assets/aistudio/-4954266530405354541_121_de8f8469.jpg',
    dam: 'Autumn Honey Sonata',
    sire: 'Royal Copper Baron',
    temperament: ['Calm', 'Intelligent', 'Observant', 'Loyal'],
    description:
      'Henry has a lush golden apricot coat and an exceptionally calm, affectionate demeanor. He loves garden playtime and resting right by your feet while you work.',
  },
  {
    id: 'poodle-05',
    name: 'Doris',
    breed: 'Toy Poodle',
    gender: 'Female',
    color: 'Caramel Red',
    ageWeeks: 9,
    dob: 'October 2, 2026',
    estAdultWeight: '5 - 6 lbs',
    currentWeight: '2.3 lbs',
    price: 700,
    deposit: 200,
    status: 'Available',
    tag: 'Ready Now',
    image: '/assets/aistudio/-4954266530405354530_121_f33ad22c.jpg',
    dam: 'Cinnamon Pearl',
    sire: 'Apricot Prince Charming',
    temperament: ['Sweet', 'Affectionate', 'Gentle', 'Playful'],
    description:
      'Doris looks like a living teddy bear with her button nose and ultra-dense curly caramel red coat. Raised in our family living room with constant love and socialization.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Bringing home our Toy Poodle Franck to Austin was the best decision we've ever made. The flight nanny service was seamless, and he arrived healthy, happy, and already started on crate training!",
    name: 'Dr. Eleanor Vance',
    location: 'Austin, TX',
    puppy: 'Franck (Toy Poodle)',
  },
  {
    quote:
      'As someone allergic to dogs, finding a truly hypoallergenic, DNA health-tested puppy was crucial. Miniature Toy Poodle provided every OFA clearance and genetic panel upfront. Dani is a dream!',
    name: 'Marcus & Sarah Jenkins',
    location: 'Denver, CO',
    puppy: 'Dani (Miniature Poodle)',
  },
  {
    quote:
      'The boutique level of care is unmatched. They Facetimed us weekly, sent detailed training logs, and delivered Zilla right to Charlotte Douglas Airport. Truly ethical breeders.',
    name: 'Victoria Sterling',
    location: 'Charlotte, NC',
    puppy: 'Zilla (Toy Poodle)',
  },
];

export const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY',
] as const;
