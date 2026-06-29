import { Type } from 'class-transformer';
import { IsArray, ValidateNested, IsInt, Min } from 'class-validator';

export class CreateFacturaItemDto {
  @IsInt()
  productoId!: number;

  @IsInt()
  @Min(1)
  cantidad!: number;
}

export class CreateFacturaDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateFacturaItemDto)
  productos!: CreateFacturaItemDto[];
}
