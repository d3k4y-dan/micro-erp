import { ConflictException } from '@nestjs/common';

export class DuplicateSkuException extends ConflictException {
  constructor(sku: string) {
    super({
      statusCode: 409,
      error: 'Duplicate SKU',
      message: `A product with SKU '${sku}' already exists for this business.`,
    });
  }
}