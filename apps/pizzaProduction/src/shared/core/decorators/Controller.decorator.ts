import { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import "reflect-metadata";

export interface ControllerMeta {
  prefix: string;
  roles?: string[];
  description?: string;
  version?: string;
}

export function Controller(data: ControllerMeta) {
  return function <T extends { new (...args: any[]): {} }>(target: T) {
    Reflect.defineMetadata("controller", data, target);
    return class extends target {
      static register(fastify: FastifyInstance) {
        const prototype = target.prototype;
        const routes: any[] = Reflect.getMetadata("routes", prototype) || [];

        for (const route of routes) {
          const fullPath = data.prefix + route.path;
          const handler = (request: FastifyRequest, reply: FastifyReply) => {
            const instance = new target();
            return prototype[route.propertyKey].call(instance, request, reply);
          };
          fastify[route.method.toLowerCase()](fullPath, handler);
        }
      }
    };
  };
}
