export interface Platform {
  id: string;
  name: string;
  url: string;
  rating: number;
  anjApproved: boolean;
  description: string;
  features: string[];
  services: string[];
}

export interface NavItem {
  label: string;
  path: string;
}
