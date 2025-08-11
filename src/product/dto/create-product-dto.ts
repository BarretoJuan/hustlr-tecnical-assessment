import {
  IsNotEmpty,
  IsNumber,
  IsString,
  Length,
  Max,
  Min,
  IsEnum,
} from 'class-validator';
import { ApparelType } from '../../commons/apparel.type';
import { Transform } from 'class-transformer';

export class CreateProductDto {
  @Length(2, 60, { message: 'Name must be between 2 and 60 characters' })
  @IsNotEmpty({ message: 'Name is required' })
  @IsString({ message: 'Name must be a string' })
  name: string;

  @Max(9999, { message: 'Price cannot exceed 9999' })
  @Min(1, { message: 'Price must be at least 1' })
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Price must be a number with up to 2 decimal places' },
  )
  @IsNotEmpty({ message: 'Price is required' })
  @Transform(({ value }) => parseFloat(value))
  price: number;

  @Length(10, 200, {
    message: 'Description must be between 10 and 200 characters',
  })
  @IsString({ message: 'Description must be a string' })
  @IsNotEmpty({ message: 'Description is required' })
  description: string;

  @IsNotEmpty({ message: 'Apparel type is required' })
  @IsEnum(ApparelType, {
    message:
      'Apparel must be a valid type: ' + Object.values(ApparelType).join(', '),
  })
  apparel: ApparelType;
}
