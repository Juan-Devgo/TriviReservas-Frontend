export interface ReservationDTO {
  uuid: string;
  lodgingUUID: string;
  userUUID: string;
  state: string;
  creationDate: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  totalPrice: number;
}
