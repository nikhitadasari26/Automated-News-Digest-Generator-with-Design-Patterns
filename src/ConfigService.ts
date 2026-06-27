import * as fs from 'fs';
import * as path from 'path';

interface Config {
  apiKey: string;
  categories: string[];
  outputFile: string;
}

export class ConfigService {
  private static instance: ConfigService;
  private config: Config;

  private constructor() {
    const configPath = path.resolve(process.cwd(), 'config.json');
    try {
      const fileContent = fs.readFileSync(configPath, 'utf-8');
      this.config = JSON.parse(fileContent);
    } catch (error) {
      console.error('Failed to read or parse config.json. Make sure it exists in the project root.');
      throw error;
    }
  }

  public static getInstance(): ConfigService {
    if (!ConfigService.instance) {
      ConfigService.instance = new ConfigService();
    }
    return ConfigService.instance;
  }

  public getApiKey(): string {
    return this.config.apiKey;
  }

  public getCategories(): string[] {
    return this.config.categories;
  }

  public getOutputFile(): string {
    return this.config.outputFile;
  }
}
