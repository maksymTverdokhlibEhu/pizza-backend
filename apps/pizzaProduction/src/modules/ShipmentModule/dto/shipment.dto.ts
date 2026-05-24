export type RegisterShipmentDto = {
  targetWarehouse: string;
  ingredients: {
    id: string;
    units: number;
  }[];
};
