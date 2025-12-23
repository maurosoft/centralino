
export interface Feature {
  id?: string;
  title: string;
  description: string;
  icon: string;
  link?: string;
}

export interface FeatureCategory {
  category: string;
  features: Feature[];
}

export interface UseCase {
  sector: string;
  benefit: string;
  icon: string;
}

export interface ModuleSection {
  title: string;
  description: string;
  items: Feature[];
}
