import { BusinessException } from "./business.exception";
import { ErrorCode } from "../constants/error-code.enum";

export class CannotServerBootException extends BusinessException {
  constructor() {
    super(ErrorCode.CANNOT_SERVER_BOOT);
  }
}
