import { LodgingDetailsDTO } from "./lodging-details-dto";

export interface LodgingDTO {
  uuid: string;
  hostUUID: string;
  title: string;
  description: string;
  type: string;
  state: string;
  creationDate: string;
  details: LodgingDetailsDTO;
}