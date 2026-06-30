import { IsNotEmpty, IsOptional } from 'class-validator';

export class CreatePostDto {
  @IsNotEmpty({ message: 'Title is required' })
  title!: string;

  @IsOptional()
  content?: string;

  @IsNotEmpty({ message: 'Author email is required' })
  authorEmail!: string;
}
