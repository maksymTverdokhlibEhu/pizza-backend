import Fastify from "fastify";

const app = Fastify({
  logger: true,
});

app.get("/health", async () => ({
  ok: true,
  service: "pizzaOrdering",
}));

app.listen({ port: 3001 })
  .then(() => {
    console.log("Pizza Ordering Service running on http://localhost:3001");
  })
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });