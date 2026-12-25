
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { startObservability } = await import(
      "./database/lib/observability/instrumentation.node"
    );

    startObservability();
  }
}
