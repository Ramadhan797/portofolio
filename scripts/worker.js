import nextWorker from "../.open-next/worker.js";

const worker = {
  async fetch(request, env, context) {
    if (env.ASSETS && (request.method === "GET" || request.method === "HEAD")) {
      const asset = await env.ASSETS.fetch(request);
      if (asset.status !== 404) return asset;
    }

    return nextWorker.fetch(request, env, context);
  },
};
export default worker;
