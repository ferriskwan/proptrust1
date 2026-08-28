export interface HDBRecord {
  _id: number;
  month: string;
  town: string;
  flat_type: string;
  block: string;
  street_name: string;
  storey_range?: string;
  floor_area_sqm: string | number;
  flat_model: string;
  lease_commence_date?: string;
  remaining_lease: string;
  resale_price: string | number;
}

export interface PropertyListing {
  id: string;
  block: string;
  streetName: string;
  town: string;
  district: string;
  flatType: string;
  flatModel: string;
  floorAreaSqm: number;
  floorAreaSqft: number;
  remainingLeaseYears: number;
  askingPrice: number;
  valuationPrice: number;
  isBelowValuation: boolean;
  estMortgage: number;
  imageUrl: string;
  amenityScore: number;
  mrtDistance: string;
  mrtName: string;
  mallDistance: string;
  mallName: string;
  schoolDistance: string;
  schoolName: string;
  trendGain: string;
  trendData: { year: number; price: number; townAvg: number }[];
  recentBlockSales: { date: string; unit: string; price: number }[];
}

export type TabType = 'home' | 'search' | 'calculator' | 'tracker';

export interface ViewingAppointment {
  id: string;
  propertyTitle: string;
  unit: string;
  date: string;
  time: string;
  status: 'Confirmed' | 'Pending' | 'Completed';
  location: string;
}

export interface JourneyStep {
  id: number;
  title: string;
  subtitle: string;
  status: 'completed' | 'in_progress' | 'upcoming';
  date?: string;
  progressPercent?: number;
}

export interface RequiredDocument {
  id: string;
  title: string;
  status: 'uploaded' | 'action_required' | 'pending_review';
  deadline?: string;
}
