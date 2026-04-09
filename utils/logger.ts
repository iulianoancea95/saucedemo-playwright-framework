export class Logger {
  private static timestamp(): string {
    return new Date().toISOString();
  }

  private static write(level: 'INFO' | 'STEP' | 'SUCCESS' | 'WARN' | 'ERROR', message: string): void {
    const line = `[${Logger.timestamp()}] [${level}] ${message}`;
    if (level === 'ERROR') {
      console.error(line);
      return;
    }
    if (level === 'WARN') {
      console.warn(line);
      return;
    }
    console.log(line);
  }

  public static info(message: string): void {
    Logger.write('INFO', message);
  }

  public static step(message: string): void {
    Logger.write('STEP', message);
  }

  public static success(message: string): void {
    Logger.write('SUCCESS', message);
  }

  public static warn(message: string): void {
    Logger.write('WARN', message);
  }

  public static error(message: string): void {
    Logger.write('ERROR', message);
  }
}
