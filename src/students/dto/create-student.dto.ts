import { IsString, IsNotEmpty, IsInt, Min, Max } from 'class-validator';

export class CreateStudentDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsInt()
  @Min(1)
  @Max(150)
  age: number;
}
