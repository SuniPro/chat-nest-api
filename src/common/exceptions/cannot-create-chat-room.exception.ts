import { BusinessException } from "./business.exception";
import { ErrorCode } from "../constants/error-code.enum";

export class CannotCreateChatRoomException extends BusinessException {
  constructor() {
    super(ErrorCode.CANNOT_CREATE_CHAT_ROOM);
  }
}
