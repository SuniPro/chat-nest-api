import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { GlobalExceptionFilter } from "./common/filters/global-exception.filter";
import { CannotServerBootException } from "./common/exceptions/cannot-server-boot.exception";
import { Logger } from "@nestjs/common";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new GlobalExceptionFilter());
  const port = process.env.PORT;
  await app.listen(port ?? 3000);
  Logger.log(
    `🚀 Application is running on: http://localhost:${port}`,
    "Bootstrap",
  );
}
bootstrap().catch(() => {
  throw new CannotServerBootException();
});
