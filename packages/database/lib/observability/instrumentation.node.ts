
import "server-only";

import { NodeSDK } from "@opentelemetry/sdk-node";
import { OTLPTraceExporter } from
  "@opentelemetry/exporter-trace-otlp-http";
import { getNodeAutoInstrumentations } from
  "@opentelemetry/auto-instrumentations-node";
import { resourceFromAttributes } from
  "@opentelemetry/resources";
import { ATTR_SERVICE_NAME } from
  "@opentelemetry/semantic-conventions";

const sdk = new NodeSDK({
  resource: resourceFromAttributes({
    [ATTR_SERVICE_NAME]: "lumina",
    "deployment.environment":
      process.env.NODE_ENV ?? "development",
  }),

  traceExporter: new OTLPTraceExporter({
    url:
      process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT ??
      "http://localhost:4318/v1/traces",

    headers: process.env.OTEL_EXPORTER_OTLP_HEADERS
      ? Object.fromEntries(
          process.env.OTEL_EXPORTER_OTLP_HEADERS
            .split(",")
            .map((item) => {
              const index = item.indexOf("=");
              return [
                item.slice(0, index).trim(),
                item.slice(index + 1).trim(),
              ];
            })
        )
      : {},
  }),

  instrumentations: [
    getNodeAutoInstrumentations({
      "@opentelemetry/instrumentation-fs": {
        enabled: false,
      },
    }),
  ],
});

let started = false;

export function startObservability() {
  if (started) return;

  sdk.start();
  started = true;
}

export { sdk };
