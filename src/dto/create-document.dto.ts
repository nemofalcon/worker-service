import { IsString, IsNumber } from 'class-validator';

export class CreateDocumentDto {

  @IsString()
  full_name: string;

  @IsString()
  phone: string;

  @IsString()
  passport: string;

  @IsNumber()
  amount: number;

  @IsString()
  comment: string;

  @IsNumber()
  created_by: number;

}