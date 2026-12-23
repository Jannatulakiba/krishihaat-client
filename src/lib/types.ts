export type Batch = {
  _id: string; title: string; cropName: string; category: string; description: string; image: string;
  district: string; harvestDate: string; totalKg: number; availableKg: number; pricePerKg: number;
  minOrderKg: number; deliveryCharge: number; status: string; operatorName: string; farmName: string;
};
export type BatchPage = { batches: Batch[]; total: number; page: number; totalPages: number };