export type RestaurantValue = {
  placeId: string;
  name: string;
  lat: number;
  lng: number;
};

export type GatheringFormValues = {
  restaurant: RestaurantValue | null;
  intro: string;
  date: Date | undefined;
  time: string;
  headcount: number;
};

export type StepHeaderContent = { title: string; sub: string };

export type SearchResult = {
  placeId: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
};
