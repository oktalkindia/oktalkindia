import { getCloudflareContext } from "@opennextjs/cloudflare";

const CLOUDFLARE_CONTEXT_SYMBOL = Symbol.for("__cloudflare-context__");

type CloudflareContextLike = { env?: Record<string, unknown> };

export function getCloudflareEnv(): Record<string, unknown> | null {
  try {
    const globalContext = (globalThis as Record<symbol, unknown>)[CLOUDFLARE_CONTEXT_SYMBOL] as CloudflareContextLike | undefined;
    if (globalContext?.env) {
      return globalContext.env;
    }
  } catch {
    // ignore and try helper
  }

  try {
    const helperContext = getCloudflareContext() as unknown as CloudflareContextLike;
    if (helperContext?.env) {
      return helperContext.env;
    }
  } catch {
    return null;
  }

  return null;
}
