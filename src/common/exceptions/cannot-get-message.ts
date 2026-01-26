import { BusinessException } from "./business.exception";
import { ErrorCode } from "../constants/error-code.enum";

export class CannotGetMessage extends BusinessException {
  constructor() {
    super(ErrorCode.CANNOT_GET_MESSAGE);
  }
}
