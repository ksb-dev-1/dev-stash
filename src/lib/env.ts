/**
 * Read a required environment variable, failing fast with a clear message
 * instead of letting `undefined` reach a library and fail somewhere obscure.
 */
export function requireEnv(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is not set. Add it to your .env file.`);
  }

  return value;
}
