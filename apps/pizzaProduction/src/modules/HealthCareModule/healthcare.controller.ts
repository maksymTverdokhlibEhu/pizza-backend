import { Controller } from "shared/decorators/Controller.decorator";
import { HealthCareService } from "./healtcare.service";
import { Get } from "shared/decorators/Route.decorator";

@Controller({ prefix: "/health" })
export class HealthCheckController {
  private service = new HealthCareService();

  @Get("/")
  check() {
    return this.service.check();
  }
}
