import {
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(
    private readonly productsService: ProductsService,
  ) {}

  /**
   * Temporary implementation.
   * Once JWT is added, userId will come from req.user.id.
   */
  @Post(':userId')
  createOrUpdate(
    @Param('userId') userId: string,
    @Body() dto: CreateProductDto,
  ) {
    return this.productsService.createOrUpdate(
      userId,
      dto,
    );
  }

  /**
   * Temporary implementation.
   * Once JWT is added, userId will come from req.user.id.
   */
  @Get(':userId')
  findAll(
    @Param('userId') userId: string,
  ) {
    return this.productsService.findAll(userId);
  }
}