export type EntityId = string;

export interface AuditableEntity {
  id: EntityId;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}
