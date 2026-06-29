import {
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  sku: string;

  @IsInt()
  @Min(0)
  currentStock: number;

  @IsNumber(
    {
      maxDecimalPlaces: 2,
    },
  )
  @Min(0.01)
  unitPrice: number;

  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;
}