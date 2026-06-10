import { IsOptional, IsString, IsNotEmpty, IsNumber, IsDate } from 'class-validator';

export class UpdateEstudianteDto {
  @IsOptional()
  @IsNumber()
  id?: number;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  nombres?: string;

  @IsOptional()
  @IsString()
  @IsNotEmpty()
  paterno?: string;

  @IsOptional()
  @IsString()
  materno?: string;

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  sexo_id?: number;

  @IsOptional()
  @IsString()
  direccion?: string;

  @IsOptional()
  @IsNumber()
  @IsNotEmpty()
  etnia_id?: number;

  @IsOptional()
  @IsDate()
  create_at?: Date;

  @IsOptional()
  @IsDate()
  updated?: Date;
}

