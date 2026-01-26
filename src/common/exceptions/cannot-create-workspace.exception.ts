import { BusinessException } from "./business.exception";
import { ErrorCode } from "../constants/error-code.enum";

export class CannotCreateWorkspaceException extends BusinessException {
  constructor() {
    super(ErrorCode.CANNOT_CREATE_WORKSPACE);
  }
}
