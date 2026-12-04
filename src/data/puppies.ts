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
    name: 'Coco',
    breed: 'Toy Poodle',
    gender: 'Female',
    color: 'Rich Red / Apricot',
    ageWeeks: 9,
    dob: 'October 1, 2026',
    estAdultWeight: '4.5 - 5.5 lbs',
    currentWeight: '2.1 lbs',
    price: 3500,
    deposit: 500,
    status: 'Available',
    tag: 'Ready Now',
    image: '/images/poodle_coco_1796249768053.jpg',
    dam: 'Ch. Amber Blossom (OFA Clear)',
    sire: 'Red Velvet Prince (Embark Clear)',
    temperament: ['Affectionate', 'Playful', 'Lap Puppy', 'Smart'],
    description:
      'Coco is an absolute darling with a rich mahogany red coat that does not fade. Raised under Early Neurological Stimulation (ENS) protocols, she is exceptionally confident, loves cuddling, and is already showing great aptitude for house training.',
  },
  {
    id: 'poodle-02',
    name: 'Charlie',
    breed: 'Miniature Poodle',
    gender: 'Male',
    color: 'Apricot',
    ageWeeks: 10,
    dob: 'September 24, 2026',
    estAdultWeight: '12 - 14 lbs',
    currentWeight: '3.8 lbs',
    price: 3200,
    deposit: 500,
    status: 'Available',
    tag: 'Ready Now',
    image: '/images/poodle_charlie_1796249769215.jpg',
    dam: 'Golden Sunshine Duchess',
    sire: 'Summit Creek Maestro',
    temperament: ['Athletic', 'Eager to Please', 'Gentle', 'Social'],
    description:
      'Charlie is a stunning miniature poodle boy with an outgoing, joyful personality. He has been introduced to grooming clippers, car rides, and children. Excellent candidate for agility or emotional support work.',
  },
  {
    id: 'poodle-03',
    name: 'Bella',
    breed: 'Toy Poodle',
    gender: 'Female',
    color: 'Black & Tan Phantom',
    ageWeeks: 8,
    dob: 'October 8, 2026',
    estAdultWeight: '4 - 5 lbs',
    currentWeight: '1.9 lbs',
    price: 4000,
    deposit: 500,
    status: 'Available',
    tag: 'Rare Color',
    image: '/images/poodle_bella_1796249769658.jpg',
    dam: 'Midnight Velvet Rose',
    sire: 'Phantom King Sterling',
    temperament: ['Clever', 'Quiet', 'Cuddle Bug', 'Alert'],
    description:
      'Bella is a breathtaking phantom toy poodle with crisp tan points over a jet-black coat. She is tiny, exquisite, and possesses a serene temperament. Vet checked with pristine health certificates.',
  },
  {
    id: 'poodle-04',
    name: 'Oliver',
    breed: 'Miniature Poodle',
    gender: 'Male',
    color: 'Silver Platinum',
    ageWeeks: 11,
    dob: 'September 17, 2026',
    estAdultWeight: '13 - 15 lbs',
    currentWeight: '4.2 lbs',
    price: 3000,
    deposit: 500,
    status: 'Reserved',
    tag: 'Reserved',
    image: '/images/poodle_oliver_1796249768887.jpg',
    dam: 'Silver Mist Sonata',
    sire: 'Royal Platinum Baron',
    temperament: ['Calm', 'Intelligent', 'Observant', 'Loyal'],
    description:
      'Oliver is clearing into a magnificent shimmering silver coat. Exceptionally calm demeanor and loves resting by your feet while working.',
  },
  {
    id: 'poodle-05',
    name: 'Daisy',
    breed: 'Toy Poodle',
    gender: 'Female',
    color: 'Cream White',
    ageWeeks: 9,
    dob: 'October 2, 2026',
    estAdultWeight: '5 - 6 lbs',
    currentWeight: '2.3 lbs',
    price: 3300,
    deposit: 500,
    status: 'Available',
    tag: 'Ready Now',
    image: '/images/poodle_daisy_1796249769127.jpg',
    dam: 'Snowdrop Pearl',
    sire: 'Ivory Prince Charming',
    temperament: ['Sweet', 'Affectionate', 'Gentle', 'Playful'],
    description:
      'Daisy looks like a living teddy bear with her button nose and ultra-dense fleece cream coat. Raised in our family living room with constant love and socialization.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Bringing home our Toy Poodle Coco to Austin was the best decision we've ever made. The flight nanny service was seamless, and she arrived healthy, happy, and already started on crate training!",
    name: 'Dr. Eleanor Vance',
    location: 'Austin, TX',
    puppy: 'Coco (Toy Poodle)',
  },
  {
    quote:
      'As someone allergic to dogs, finding a truly hypoallergenic, DNA health-tested puppy was crucial. Miniature Toy Poodle provided every OFA clearance and genetic panel upfront. Charlie is a dream!',
    name: 'Marcus & Sarah Jenkins',
    location: 'Denver, CO',
    puppy: 'Charlie (Miniature Poodle)',
  },
  {
    quote:
      'The boutique level of care is unmatched. They Facetimed us weekly, sent detailed training logs, and delivered Bella right to Charlotte Douglas Airport. Truly ethical breeders.',
    name: 'Victoria Sterling',
    location: 'Charlotte, NC',
    puppy: 'Bella (Toy Poodle)',
  },
];

export const US_STATES = [
  'AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA',
  'HI','ID','IL','IN','IA','KS','KY','LA','ME','MD',
  'MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ',
  'NM','NY','NC','ND','OH','OK','OR','PA','RI','SC',
  'SD','TN','TX','UT','VT','VA','WA','WV','WI','WY',
] as const;
