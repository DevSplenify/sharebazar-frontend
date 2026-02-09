declare module "bcryptjs" {
  /**
   * Generate a salt synchronously or asynchronously.
   */
  export function genSalt(rounds?: number): Promise<string>;
  export function genSaltSync(rounds?: number): string;

  /**
   * Hash a string.
   */
  export function hash(s: string, salt: string | number): Promise<string>;
  export function hashSync(s: string, salt?: string | number): string;

  /**
   * Compare a string to a hash.
   */
  export function compare(s: string, hash: string): Promise<boolean>;
  export function compareSync(s: string, hash: string): boolean;

  /**
   * Get the number of rounds used to encrypt.
   */
  export function getRounds(hash: string): number;

  /**
   * Get the salt portion from a hash.
   */
  export function getSalt(hash: string): string;
}
