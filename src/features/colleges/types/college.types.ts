export interface Course {
  id: number;
  name: string;
  duration: string;
  fees: number;
}

export interface Placement {
  highestPackage: number;
  averagePackage: number;
  placementPercentage: number;
}

export interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
}

export interface College {
  id: number;
  name: string;
  location: string;
  fees: number;
  rating: number;
  image: string;

  overview: string;

  courses: Course[];

  placements: Placement;

  reviews: Review[];
}

export interface CollegesResponse {
  data: College[];
  total: number;
  page: number;
  totalPages: number;
}