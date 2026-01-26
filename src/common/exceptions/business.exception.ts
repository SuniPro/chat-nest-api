import { HttpException } from "@nestjs/common";
import { ErrorCode } from "../constants/error-code.enum";

export class BusinessException extends HttpException {
  constructor(
    public readonly error: ErrorCode,
    metadata?: string,
  ) {
    super(
      {
        status: error.status,
        code: error.code,
        description: error.description,
        metadata,
      },
      error.status,
    );
  }

  getStatus() {
    return this.error.status;
  }

  getCode() {
    return this.error.code;
  }

  getMessage() {
    return this.error.description;
  }
}
