export type WarehouseConfig = {
  workingHours: { from: number; to: number };
  minUnits: number;
  maxUnits: number;
};

export type Shipment = {
  warehouse: string;
  ingredientId: string;
  units: number;
};
