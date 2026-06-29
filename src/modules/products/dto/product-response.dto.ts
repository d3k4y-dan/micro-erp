import { StockStatus } from '../../../common/enums/stock-status.enum';

export class ProductResponseDto {
  id: string;

  name: string;

  sku: string;

  currentStock: number;

  unitPrice: number;

  description?: string;

  stockStatus: StockStatus;

  createdAt: Date;

  updatedAt: Date;
}