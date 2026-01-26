import { BusinessException } from "./business.exception";
import { ErrorCode } from "../constants/error-code.enum";

export class CannotFoundUserException extends BusinessException {
  constructor() {
    super(ErrorCode.CANNOT_FOUND_USER);
  }
}
