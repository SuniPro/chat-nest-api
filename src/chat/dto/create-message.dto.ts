import { IsUUID, IsNotEmpty } from "class-validator";

export class CreateMessageDto {
  @IsUUID()
  roomId: string;

  @IsNotEmpty()
  contents: string;

  @IsNotEmpty()
  username: string;
}
