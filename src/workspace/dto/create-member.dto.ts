import { IsEnum, IsNotEmpty, IsUUID } from "class-validator";
import { Role } from "../../chat/types/chat.types";

export class CreateWorkspaceMemberDto {
  @IsUUID()
  workspace_id: string;

  @IsNotEmpty()
  username: string;

  @IsEnum(Role)
  role: Role;
}
