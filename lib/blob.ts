// MOCKED — in-memory replacement for @vercel/blob (data lost on container restart/sleep)
interface BlobEntry {
  body: Buffer;
  contentType: string;
}

const globalForBlob = globalThis as typeof globalThis & {
  __lideraBlobStore?: Map<string, BlobEntry>;
};

const store = globalForBlob.__lideraBlobStore ?? new Map<string, BlobEntry>();
globalForBlob.__lideraBlobStore = store;

export async function ler(path: string): Promise<ArrayBuffer | null> {
  const entry = store.get(path);
  if (!entry) return null;
  return entry.body.buffer.slice(
    entry.body.byteOffset,
    entry.body.byteOffset + entry.body.byteLength,
  ) as ArrayBuffer;
}

export async function guardar(
  path: string,
  body: string | Buffer,
  contentType: string,
): Promise<{ pathname: string }> {
  const buffer = typeof body === 'string' ? Buffer.from(body, 'utf-8') : Buffer.from(body);
  store.set(path, { body: buffer, contentType });
  return { pathname: path };
}

export async function listar(prefix: string): Promise<string[]> {
  return Array.from(store.keys()).filter((key) => key.startsWith(prefix));
}
