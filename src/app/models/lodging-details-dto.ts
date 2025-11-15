import { LocationDTO } from "./location-dto";

export interface LodgingDetailsDTO {
  lodgingUUID: string;
  price: number;
  services: string[];
  pictures: string[];
  maxGuests: number;
  location: LocationDTO;
}