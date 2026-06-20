import {
  buildClient,
  sendByApiContract,
} from "@lokalise/backend-http-client";
import {
  ingredientAvailabilityContract,
  type IngredientAvailabilityRequest,
  type IngredientAvailabilityResponse,
} from "shared/contracts/ingredientAvailability.contract";

type ServiceResult = {
  status: number;
  body: IngredientAvailabilityResponse | { message: string };
};

export class IngridientsService {
  private readonly baseUrl =
    process.env.INGRIDIENTS_SERVICE_URL ?? "http://localhost:3000";
  private readonly client = buildClient(this.baseUrl);

  async check(body: IngredientAvailabilityRequest): Promise<ServiceResult> {
    const response = await sendByApiContract(
      this.client,
      ingredientAvailabilityContract,
      {
        body,
        pathParams: {},
        queryParams: {},
        headers: {},
      },
    );

    if ("result" in response) {
      return {
        status: response.result.statusCode,
        body: response.result.body,
      };
    }

    if ("statusCode" in response.error) {
      return {
        status: response.error.statusCode,
        body: {
          message: "Ingridients request failed",
        },
      };
    }

    return {
      status: 502,
      body: {
        message: "Ingridients returned invalid response",
      },
    };
  }
}
