import { pgTable, uuid, varchar, text, integer, decimal, boolean, timestamp, pgEnum, jsonb } from 'drizzle-orm/pg-core';

export const genderEnum = pgEnum('gender', ['M', 'F']);
export const memberStatusEnum = pgEnum('member_status', ['active', 'inactive', 'suspended']);
export const paymentMethodEnum = pgEnum('payment_method', ['telebirr', 'cbe_birr', 'bank_transfer', 'cash']);
export const paymentStatusEnum = pgEnum('payment_status', ['pending', 'processing', 'completed', 'failed']);
export const syncStatusEnum = pgEnum('sync_status', ['pending', 'synced', 'conflict']);
export const syncActionEnum = pgEnum('sync_action', ['create', 'update', 'delete']);
export const eudrStatusEnum = pgEnum('eudr_status', ['pending', 'verified', 'flagged']);

export const cooperatives = pgTable('cooperatives', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 255 }).notNull(),
  nameAmharic: varchar('name_amharic', { length: 255 }),
  type: varchar('type', { length: 50 }).notNull().default('primary'),
  registrationNumber: varchar('registration_number', { length: 100 }).unique(),
  regionCode: varchar('region_code', { length: 10 }).notNull(),
  zoneCode: varchar('zone_code', { length: 20 }),
  woredaCode: varchar('woreda_code', { length: 20 }),
  kebeleCode: varchar('kebele_code', { length: 20 }),
  phone: varchar('phone', { length: 20 }),
  email: varchar('email', { length: 255 }),
  establishedDate: varchar('established_date', { length: 20 }),
  memberCount: integer('member_count').default(0),
  isActive: boolean('is_active').default(true),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const members = pgTable('members', {
  id: uuid('id').primaryKey().defaultRandom(),
  cooperativeId: uuid('cooperative_id').notNull().references(() => cooperatives.id),
  memberNumber: varchar('member_number', { length: 50 }).notNull(),
  fullName: varchar('full_name', { length: 255 }).notNull(),
  fullNameAmharic: varchar('full_name_amharic', { length: 255 }),
  fatherName: varchar('father_name', { length: 255 }).notNull(),
  fatherNameAmharic: varchar('father_name_amharic', { length: 255 }),
  grandfatherName: varchar('grandfather_name', { length: 255 }),
  gender: genderEnum('gender').notNull(),
  dateOfBirth: varchar('date_of_birth', { length: 20 }),
  phone: varchar('phone', { length: 20 }),
  regionCode: varchar('region_code', { length: 10 }).notNull(),
  zoneCode: varchar('zone_code', { length: 20 }),
  woredaCode: varchar('woreda_code', { length: 20 }),
  kebeleCode: varchar('kebele_code', { length: 20 }),
  farmSizeHectares: decimal('farm_size_hectares', { precision: 10, scale: 2 }),
  farmLatitude: decimal('farm_latitude', { precision: 10, scale: 7 }),
  farmLongitude: decimal('farm_longitude', { precision: 10, scale: 7 }),
  crops: jsonb('crops').$type<string[]>().default([]),
  joinDate: varchar('join_date', { length: 20 }).notNull(),
  status: memberStatusEnum('status').default('active'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const produceCollections = pgTable('produce_collections', {
  id: uuid('id').primaryKey().defaultRandom(),
  cooperativeId: uuid('cooperative_id').notNull().references(() => cooperatives.id),
  memberId: uuid('member_id').notNull().references(() => members.id),
  collectionDate: varchar('collection_date', { length: 20 }).notNull(),
  produceType: varchar('produce_type', { length: 100 }).notNull(),
  weightKg: decimal('weight_kg', { precision: 10, scale: 2 }).notNull(),
  grade: varchar('grade', { length: 20 }).notNull(),
  moisturePercent: decimal('moisture_percent', { precision: 5, scale: 2 }),
  pricePerKg: decimal('price_per_kg', { precision: 10, scale: 2 }).notNull(),
  totalAmount: decimal('total_amount', { precision: 12, scale: 2 }).notNull(),
  collectedBy: varchar('collected_by', { length: 255 }).notNull(),
  collectionPoint: varchar('collection_point', { length: 255 }).notNull(),
  batchNumber: varchar('batch_number', { length: 100 }),
  notes: text('notes'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const payments = pgTable('payments', {
  id: uuid('id').primaryKey().defaultRandom(),
  cooperativeId: uuid('cooperative_id').notNull().references(() => cooperatives.id),
  memberId: uuid('member_id').notNull().references(() => members.id),
  amount: decimal('amount', { precision: 12, scale: 2 }).notNull(),
  currency: varchar('currency', { length: 3 }).notNull().default('ETB'),
  paymentMethod: paymentMethodEnum('payment_method').notNull(),
  paymentReference: varchar('payment_reference', { length: 255 }),
  status: paymentStatusEnum('status').default('pending'),
  relatedCollectionId: uuid('related_collection_id').references(() => produceCollections.id),
  description: text('description'),
  paidAt: timestamp('paid_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const inventory = pgTable('inventory', {
  id: uuid('id').primaryKey().defaultRandom(),
  cooperativeId: uuid('cooperative_id').notNull().references(() => cooperatives.id),
  itemName: varchar('item_name', { length: 255 }).notNull(),
  itemType: varchar('item_type', { length: 50 }).notNull(),
  quantity: decimal('quantity', { precision: 12, scale: 2 }).notNull(),
  unit: varchar('unit', { length: 50 }).notNull(),
  warehouseLocation: varchar('warehouse_location', { length: 255 }).notNull(),
  batchNumber: varchar('batch_number', { length: 100 }),
  expiryDate: varchar('expiry_date', { length: 20 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const eudrTraces = pgTable('eudr_traces', {
  id: uuid('id').primaryKey().defaultRandom(),
  cooperativeId: uuid('cooperative_id').notNull().references(() => cooperatives.id),
  memberId: uuid('member_id').notNull().references(() => members.id),
  collectionId: uuid('collection_id').notNull().references(() => produceCollections.id),
  farmLatitude: decimal('farm_latitude', { precision: 10, scale: 7 }).notNull(),
  farmLongitude: decimal('farm_longitude', { precision: 10, scale: 7 }).notNull(),
  farmPolygon: jsonb('farm_polygon'),
  deforestationFreeDate: varchar('deforestation_free_date', { length: 20 }).notNull(),
  verifiedBy: varchar('verified_by', { length: 255 }),
  verifiedAt: timestamp('verified_at'),
  ddsReference: varchar('dds_reference', { length: 255 }),
  exportBatchId: varchar('export_batch_id', { length: 255 }),
  status: eudrStatusEnum('status').default('pending'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const syncLog = pgTable('sync_log', {
  id: uuid('id').primaryKey().defaultRandom(),
  entityType: varchar('entity_type', { length: 100 }).notNull(),
  entityId: uuid('entity_id').notNull(),
  action: syncActionEnum('action').notNull(),
  payload: jsonb('payload').notNull(),
  syncedAt: timestamp('synced_at'),
  status: syncStatusEnum('status').default('pending'),
  deviceId: varchar('device_id', { length: 255 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});
