export type DestinationType = 'beach' | 'mountain' | 'city';

export interface Destination {
  id: string;
  name: string;
  imageUrl: string;
  location: string;
  type: DestinationType;
  priceLevel: 1 | 2 | 3 | 4 | 5;
  rating: number;
  description: string;
  visitDuration: number;
  costs: {
    food: number;
    accommodation: number;
    transport: number;
  };
}

export interface ItineraryItem extends Destination {
  itineraryId: string;
  date: string;
  startTime?: string;
  endTime?: string;
}

export interface BudgetSummary {
  maxBudget: number;
  totalSpent: number;
  spentByCategories: {
    food: number;
    accommodation: number;
    transport: number;
  };
}