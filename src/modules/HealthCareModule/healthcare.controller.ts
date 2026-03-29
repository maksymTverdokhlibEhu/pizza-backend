import { Controller } from "src/shared/core/decorators/Controller.decorator";
import { HealthCareService } from "./healtcare.service";
import { Get } from "src/shared/core/decorators/Route.decorator";

@Controller({ prefix: "/health" })
export class HealthCheckController {
  private service = new HealthCareService();

  @Get("/")
  check() {
    return this.service.check();
  }
}
