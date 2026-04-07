import type { Destination, ItineraryItem } from '../types';
import { initialDestinations } from './mockData';

const DESTINATIONS_KEY = 'travel_planner_destinations';
const ITINERARY_KEY = 'travel_planner_itinerary';
const BUDGET_KEY = 'travel_planner_max_budget';


export const getDestinations = (): Destination[] => {
  const data = localStorage.getItem(DESTINATIONS_KEY);
  if (!data) {
    localStorage.setItem(DESTINATIONS_KEY, JSON.stringify(initialDestinations));
    return initialDestinations;
  }
  return JSON.parse(data);
};

export const saveDestinations = (destinations: Destination[]): void => {
  localStorage.setItem(DESTINATIONS_KEY, JSON.stringify(destinations));
};

export const getItinerary = (): ItineraryItem[] => {
  const data = localStorage.getItem(ITINERARY_KEY);
  return data ? JSON.parse(data) : [];
};

export const saveItinerary = (items: ItineraryItem[]): void => {
  localStorage.setItem(ITINERARY_KEY, JSON.stringify(items));
};

export const getMaxBudget = (): number => {
  const data = localStorage.getItem(BUDGET_KEY);
  return data ? Number(data) : 10000000;
};

export const saveMaxBudget = (budget: number): void => {
  localStorage.setItem(BUDGET_KEY, budget.toString());
};