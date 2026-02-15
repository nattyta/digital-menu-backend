import { IsString, IsNumber, IsEnum, IsOptional, IsBoolean } from 'class-validator';
import { MenuCategory } from '../entities/menu-item.entity';
import { Transform } from 'class-transformer';

export class CreateMenuDto {
  @IsString()
  name: string;

  @IsString()
  description: string;

  @IsNumber()
  price: number;

  @Transform(({ value }) => value?.toLowerCase().trim())
  @IsEnum(MenuCategory)
  category: MenuCategory;



  @IsOptional()
  @IsString()
  image?: string;

  @IsOptional()
  @IsBoolean()
  available?: boolean;

  @IsOptional()
  modification?: object;

  @IsOptional()
  addon?: object;

  @IsOptional()
  extra?: object;
}
