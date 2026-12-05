export type ImageAsset = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type Site = {
  name: string;
  legalName: string;
  title: string;
  designations: string[];
  positioning: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  license: string;
  portrait: ImageAsset;
  seated: ImageAsset;
  quote: string;
  bio: string[];
  stats: Stat[];
  favoriteSpot: {
    name: string;
    text: string;
  };
  youtube: {
    handle: string;
    url: string;
  };
  socials: SocialLink[];
  brokerage: {
    name: string;
    street: string;
    city: string;
    state: string;
    zip: string;
    phoneDisplay: string;
    phoneHref: string;
    url: string;
  };
  compliance: {
    iabsHref: string;
    iabsLabel: string;
    consumerHref: string;
    consumerLabel: string;
  };
};

export type Service = {
  title: string;
  text: string;
};

export type Testimonial = {
  name: string;
  quote: string;
};

export type Cause = {
  title: string;
  text: string;
  href: string;
  linkLabel: string;
};

export type ListingPhoto = {
  src: string;
  alt: string;
};

export type Listing = {
  slug: string;
  address: string;
  city: string;
  state: string;
  price: number | null;
  beds: number;
  baths: number;
  sqft: number;
  acres: number | null;
  status: string;
  videoUrl?: string;
  photos: ListingPhoto[];
  summary: string;
  description: string;
};

export type Guide = {
  slug: string;
  title: string;
  area: string;
  excerpt: string;
  body: string;
};

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  body: string;
};

export type AboutPage = {
  heading: string;
  paragraphs: string[];
};

export type CoachingOffer = {
  title: string;
  summary: string;
  premium: boolean;
  href: string;
  todo: string;
};

export type CoachingProduct = {
  title: string;
  href: string;
  todo: string;
};

export type Coaching = {
  positioning: string;
  tagline: string;
  heading: string;
  intro: string;
  mission: string;
  promise: string;
  values: { name: string; text: string }[];
  sessions: CoachingOffer[];
  guide: {
    title: string;
    text: string;
    label: string;
    href: string;
    todo: string;
  };
  products: CoachingProduct[];
  community: {
    name: string;
    description: string;
    label: string;
    href: string;
    todo: string;
  };
  note: {
    heading: string;
    lead: string;
    paragraphs: string[];
    footnote: string;
  };
};

export type Video = {
  slug: string;
  title: string;
  youtubeId: string;
  date: string;
  duration: string;
  thumbnail: string;
  description: string;
};
