import "reflect-metadata";

export interface RouteMeta {
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  propertyKey: string;
}

export function Route(method: RouteMeta["method"], path: string) {
  return function (target: any, propertyKey: string) {
    const routes: RouteMeta[] = Reflect.getMetadata("routes", target) || [];
    routes.push({ method, path, propertyKey });
    Reflect.defineMetadata("routes", routes, target);
  };
}

export const Get = (path: string) => Route("GET", path);
export const Post = (path: string) => Route("POST", path);
