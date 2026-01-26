import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import { Request, Response } from "express";

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let body: any = {
      statusCode: status,
      code: "INTERNAL_ERROR",
      message: "서버 오류가 발생했습니다.",
    };

    if (exception instanceof HttpException) {
      status = exception.getStatus();

      const responseObj = exception.getResponse();
      if (typeof responseObj === "object") {
        const { statusCode, code, message, metadata } = responseObj as any;
        body = {
          statusCode: statusCode ?? status,
          code: code ?? "UNKNOWN",
          message: message ?? "오류가 발생했습니다.",
          metadata,
        };
      } else {
        body.message = responseObj;
      }
    }

    this.logger.error(`[${request.method}] ${request.url}`, {
      status,
      error: exception,
    });

    response.status(status).json({
      ...body,
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
