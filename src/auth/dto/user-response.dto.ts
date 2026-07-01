import { Role } from 'src/generated/prisma/enums';

export class UserResponseDto {
  id!: string;
  email!: string;
  name?: string | null;
  role!: Role;
  createdAt!: Date;
}
