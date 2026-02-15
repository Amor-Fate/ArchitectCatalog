export interface BCategory {
  id: number;
  name: string;
  viewOrder: number;
  type: number;
  isActive: boolean;
}

export interface BuildingDisplay {
  id: number;
  name: string;
  icon: string;
  topImageUrl: string;
  location: string;
  year: number;
  client: string;
  status: string;
  categories: string[];
  details: BuildingDisplayDetails[];
  viewOrder: number;
}

export interface BuildingDisplayDetails {
  id: number;
  text: string;
  url: string;
  typeId: number;
}

export interface BuildingDisplayComponentProps {
  data: BuildingDisplay;
}

export interface SocialItem {
  address: string;
  typeId: number;
}

export interface Partner {
  id: number;
  name: string;
  photoUrl: string;
  description: string;
  websiteUrl: string;
  social: string;
  viewOrder: number;
}

export interface Furniture {
  id: number;
  content: string;
  viewOrder: number;
}

export interface Services {
  id: number;
  name: string;
  photoUrl: string;
  description: string;
  viewOrder: number;
}
