export type RuntimeTrace = {
  plugin: string;
  startedAt: string;
  finishedAt: string;
  inputKind: string;
  outputKind: string;
  notes?: string[];
  metrics?: Record<string, number | string | boolean>;
};

export async function traced<T>(params: {
  plugin: string;
  inputKind: string;
  outputKind: string;
  run: () => Promise<T> | T;
}): Promise<{ result: T; trace: RuntimeTrace }> {
  const startedAt = new Date().toISOString();
  const result = await params.run();
  const finishedAt = new Date().toISOString();
  return {
    result,
    trace: {
      plugin: params.plugin,
      startedAt,
      finishedAt,
      inputKind: params.inputKind,
      outputKind: params.outputKind,
    },
  };
}
