declare module "pg" {
  export class Pool {
    constructor(config?: any);
    connect(): Promise<any>;
    query(text: string, params?: any[]): Promise<{ rows: any[]; rowCount: number }>;
    end(): Promise<void>;
  }
  export interface PoolClient {
    query(text: string, params?: any[]): Promise<{ rows: any[]; rowCount: number }>;
    release(): void;
  }
  export default { Pool };
}