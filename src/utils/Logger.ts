type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export class Logger {
  private static instance: Logger;
  private enabled: boolean = true;
  private level: LogLevel = 'info';
  private prefix: string = '[GraphicsEngine]';

  private constructor() {}

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  setLevel(level: LogLevel): void {
    this.level = level;
  }

  setPrefix(prefix: string): void {
    this.prefix = prefix;
  }

  private shouldLog(messageLevel: LogLevel): boolean {
    const levels: LogLevel[] = ['debug', 'info', 'warn', 'error'];
    return this.enabled && levels.indexOf(messageLevel) >= levels.indexOf(this.level);
  }

  debug(...args: any[]): void {
    if (this.shouldLog('debug')) {
      console.debug(`${this.prefix} 🔍`, ...args);
    }
  }

  info(...args: any[]): void {
    if (this.shouldLog('info')) {
      console.info(`${this.prefix} ℹ️`, ...args);
    }
  }

  warn(...args: any[]): void {
    if (this.shouldLog('warn')) {
      console.warn(`${this.prefix} ⚠️`, ...args);
    }
  }

  error(...args: any[]): void {
    if (this.shouldLog('error')) {
      console.error(`${this.prefix} ❌`, ...args);
    }
  }

  // Static convenience methods
  static debug(...args: any[]): void {
    Logger.getInstance().debug(...args);
  }

  static info(...args: any[]): void {
    Logger.getInstance().info(...args);
  }

  static warn(...args: any[]): void {
    Logger.getInstance().warn(...args);
  }

  static error(...args: any[]): void {
    Logger.getInstance().error(...args);
  }
}
