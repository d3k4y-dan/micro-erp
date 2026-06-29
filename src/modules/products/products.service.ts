import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ApiResponseDto } from 'src/common/dto/api-response.dto';
import { StockStatus } from 'src/common/enums/stock-status.enum';

import { Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductResponseDto } from './dto/product-response.dto';
import { Product } from './entities/product.entity';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productRepository: Repository<Product>,
  ) { }

  async createOrUpdate(
    userId: string,
    dto: CreateProductDto,
  ): Promise<ApiResponseDto<ProductResponseDto>> {
    let product = await this.productRepository.findOne({
      where: {
        userId,
        sku: dto.sku,
      },
    });

    let message: string;

    if (product) {
      product.name = dto.name;
      product.description = dto.description;
      product.currentStock = dto.currentStock;
      product.unitPrice = dto.unitPrice;

      product = await this.productRepository.save(product);

      message = 'Product updated successfully.';
    } else {
      product = this.productRepository.create({
        ...dto,
        userId,
      });

      product = await this.productRepository.save(product);

      message = 'Product created successfully.';
    }

    return new ApiResponseDto(
      true,
      message,
      this.toResponseDto(product),
    );
  }

  async findAll(
    userId: string,
  ): Promise<ApiResponseDto<ProductResponseDto[]>> {
    const products = await this.productRepository
      .createQueryBuilder('product')
      .where('product.user_id = :userId', { userId })
      .orderBy(
        `
      CASE
        WHEN product.current_stock = 0 THEN 0
        WHEN product.current_stock < 10 THEN 1
        ELSE 2
      END
      `,
        'ASC',
      )
      .addOrderBy('product.name', 'ASC')
      .getMany();

    return new ApiResponseDto(
      true,
      'Products retrieved successfully.',
      products.map((product) => this.toResponseDto(product)),
    );
  }

  private toResponseDto(
    product: Product,
  ): ProductResponseDto {
    return {
      id: product.id,
      name: product.name,
      sku: product.sku,
      description: product.description,
      currentStock: product.currentStock,
      unitPrice: product.unitPrice,
      stockStatus: this.getStockStatus(
        product.currentStock,
      ),
      createdAt: product.createdAt,
      updatedAt: product.updatedAt,
    };
  }

  private getStockStatus(
    stock: number,
  ): StockStatus {
    if (stock === 0) {
      return StockStatus.OUT_OF_STOCK;
    }

    if (stock < 10) {
      return StockStatus.LOW;
    }

    return StockStatus.NORMAL;
  }
}