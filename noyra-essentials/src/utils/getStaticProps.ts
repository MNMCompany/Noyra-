import type { GetStaticPropsContext } from "next";

export function withRevalidate<T>(fn: (ctx: GetStaticPropsContext) => Promise<{ props: T }>) {
  return async (ctx: GetStaticPropsContext) => {
    const result = await fn(ctx);
    return { ...result, revalidate: 60 };
  };
}
