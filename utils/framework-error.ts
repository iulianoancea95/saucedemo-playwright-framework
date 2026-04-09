export class FrameworkError extends Error {
  public readonly context: Record<string, unknown>;
  public override readonly cause?: unknown;

  public constructor(message: string, context: Record<string, unknown> = {}, cause?: unknown) {
    super(message);
    this.name = 'FrameworkError';
    this.context = context;
    this.cause = cause;
  }

  public toReadableMessage(): string {
    const contextParts = Object.entries(this.context)
      .filter(([, value]) => value !== undefined && value !== '')
      .map(([key, value]) => `${key}: ${String(value)}`);

    return contextParts.length > 0
      ? `${this.message} | ${contextParts.join(' | ')}`
      : this.message;
  }
}
