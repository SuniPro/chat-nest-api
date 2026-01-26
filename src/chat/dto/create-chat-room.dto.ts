import { IsNotEmpty, IsOptional, IsUUID } from "class-validator";

export class CreateChatRoomDto {
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsUUID()
  workspaceId?: string;
}
