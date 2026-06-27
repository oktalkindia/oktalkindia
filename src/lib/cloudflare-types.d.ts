interface D1ResultMeta {
  changes?: number;
  last_row_id?: number;
}

interface D1RunResult {
  meta: D1ResultMeta;
}

interface D1AllResult<T = Record<string, unknown>> {
  results?: T[];
}

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run(): Promise<D1RunResult>;
  all<T = Record<string, unknown>>(): Promise<D1AllResult<T>>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface R2PutOptions {
  httpMetadata?: {
    contentType?: string;
  };
}

interface R2ObjectBody {
  key: string;
  body?: ReadableStream | null;
  httpEtag?: string;
  size?: number;
  httpMetadata?: {
    contentType?: string;
  };
}

interface R2Bucket {
  put(key: string, value: ArrayBuffer | ArrayBufferView | string | ReadableStream, options?: R2PutOptions): Promise<R2ObjectBody>;
  get(key: string): Promise<R2ObjectBody | null>;
}
