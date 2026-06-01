export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ValueItem {
  id: string;
  title: string;
  description: string;
}

export interface HomePageContent {
  heroTitle: string;
  heroSubtitle: string;
  heroCtaText: string;
  featuresTitle: string;
  featuresSubtitle: string;
  features: Array<{ id: string; title: string; description: string; icon: string }>;
  trustedByTitle: string;
  trustedByLogos: string[];
}

export interface AboutPageContent {
  title: string;
  subtitle: string;
  ourStory: string;
  missionTitle: string;
  missionText: string;
  values: ValueItem[];
  leadershipTitle: string;
  leadershipTeam: TeamMember[];
}

export interface ServicesPageContent {
  title: string;
  subtitle: string;
  introText: string;
  services: ServiceItem[];
  consultationTitle: string;
  consultationText: string;
  consultationCta: string;
}

export interface ContactPageContent {
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  address: string;
  officeHours: string;
  supportHelp: string;
}

export interface SiteContent {
  home: HomePageContent;
  about: AboutPageContent;
  services: ServicesPageContent;
  contact: ContactPageContent;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  status: 'draft' | 'published';
  date: string;
  coverImage: string;
  readTime: string;
  likes: number;
}
