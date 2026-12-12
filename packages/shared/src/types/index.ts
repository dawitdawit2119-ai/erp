export interface Cooperative {
  id: string;
  name: string;
  nameAmharic: string;
  type: 'primary' | 'union' | 'federation';
  registrationNumber: string;
  regionCode: string;
  zoneCode: string;
  woredaCode: string;
  kebeleCode?: string;
  phone?: string;
  email?: string;
  establishedDate: string;
  memberCount: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Member {
  id: string;
  cooperativeId: string;
  memberNumber: string;
  fullName: string;
  fullNameAmharic?: string;
  fatherName: string;
  fatherNameAmharic?: string;
  grandfatherName?: string;
  gender: 'M' | 'F';
  dateOfBirth?: string;
  phone?: string;
  regionCode: string;
  zoneCode: string;
  woredaCode: string;
  kebeleCode?: string;
  farmSizeHectares?: number;
  farmLatitude?: number;
  farmLongitude?: number;
  crops: string[];
  joinDate: string;
  status: 'active' | 'inactive' | 'suspended';
  createdAt: string;
  updatedAt: string;
}

export interface ProduceCollection {
  id: string;
  cooperativeId: string;
  memberId: string;
  collectionDate: string;
  produceType: string;
  weightKg: number;
  grade: string;
  moisturePercent?: number;
  pricePerKg: number;
  totalAmount: number;
  collectedBy: string;
  collectionPoint: string;
  batchNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Payment {
  id: string;
  cooperativeId: string;
  memberId: string;
  amount: number;
  currency: 'ETB';
  paymentMethod: 'telebirr' | 'cbe_birr' | 'bank_transfer' | 'cash';
  paymentReference?: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  relatedCollectionId?: string;
  description?: string;
  paidAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface InventoryItem {
  id: string;
  cooperativeId: string;
  itemName: string;
  itemType: 'produce' | 'input' | 'equipment';
  quantity: number;
  unit: string;
  warehouseLocation: string;
  batchNumber?: string;
  expiryDate?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EudrTrace {
  id: string;
  cooperativeId: string;
  memberId: string;
  collectionId: string;
  farmLatitude: number;
  farmLongitude: number;
  farmPolygon?: string;
  deforestationFreeDate: string;
  verifiedBy?: string;
  verifiedAt?: string;
  ddsReference?: string;
  exportBatchId?: string;
  status: 'pending' | 'verified' | 'flagged';
  createdAt: string;
  updatedAt: string;
}

export interface SyncRecord {
  id: string;
  entityType: string;
  entityId: string;
  action: 'create' | 'update' | 'delete';
  payload: string;
  syncedAt?: string;
  status: 'pending' | 'synced' | 'conflict';
  deviceId: string;
  createdAt: string;
}
