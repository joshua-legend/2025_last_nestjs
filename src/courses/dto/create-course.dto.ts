import { Type } from 'class-transformer';
import { IsString, IsNotEmpty, IsInt, Min } from 'class-validator';

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @IsInt()
  @Min(1)
  @Type(() => Number)
  teacherId: number;
}
