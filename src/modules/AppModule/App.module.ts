import Fastify, { FastifyInstance } from "fastify";

export class AppModule {
  public fastify: FastifyInstance;

  constructor(public port: number = 3000) {
    this.fastify = Fastify({
      logger: true,
    });
  }

  public async start() {
    try {
      await this.fastify.listen({ port: this.port });
      console.log(`Server running on http://localhost:${this.port}`);
    } catch (err) {
      this.fastify.log.error(err);
      process.exit(1);
    }
  }
}
