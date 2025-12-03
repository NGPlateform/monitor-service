
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Network
 * 
 */
export type Network = $Result.DefaultSelection<Prisma.$NetworkPayload>
/**
 * Model Contract
 * 
 */
export type Contract = $Result.DefaultSelection<Prisma.$ContractPayload>
/**
 * Model Block
 * 
 */
export type Block = $Result.DefaultSelection<Prisma.$BlockPayload>
/**
 * Model Event
 * 
 */
export type Event = $Result.DefaultSelection<Prisma.$EventPayload>
/**
 * Model FunctionCall
 * 
 */
export type FunctionCall = $Result.DefaultSelection<Prisma.$FunctionCallPayload>
/**
 * Model Checkpoint
 * 
 */
export type Checkpoint = $Result.DefaultSelection<Prisma.$CheckpointPayload>
/**
 * Model Anomaly
 * 
 */
export type Anomaly = $Result.DefaultSelection<Prisma.$AnomalyPayload>
/**
 * Model NetworkStats
 * 
 */
export type NetworkStats = $Result.DefaultSelection<Prisma.$NetworkStatsPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Networks
 * const networks = await prisma.network.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Networks
   * const networks = await prisma.network.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.network`: Exposes CRUD operations for the **Network** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Networks
    * const networks = await prisma.network.findMany()
    * ```
    */
  get network(): Prisma.NetworkDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.contract`: Exposes CRUD operations for the **Contract** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Contracts
    * const contracts = await prisma.contract.findMany()
    * ```
    */
  get contract(): Prisma.ContractDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.block`: Exposes CRUD operations for the **Block** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Blocks
    * const blocks = await prisma.block.findMany()
    * ```
    */
  get block(): Prisma.BlockDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.event`: Exposes CRUD operations for the **Event** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Events
    * const events = await prisma.event.findMany()
    * ```
    */
  get event(): Prisma.EventDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.functionCall`: Exposes CRUD operations for the **FunctionCall** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more FunctionCalls
    * const functionCalls = await prisma.functionCall.findMany()
    * ```
    */
  get functionCall(): Prisma.FunctionCallDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.checkpoint`: Exposes CRUD operations for the **Checkpoint** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Checkpoints
    * const checkpoints = await prisma.checkpoint.findMany()
    * ```
    */
  get checkpoint(): Prisma.CheckpointDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.anomaly`: Exposes CRUD operations for the **Anomaly** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Anomalies
    * const anomalies = await prisma.anomaly.findMany()
    * ```
    */
  get anomaly(): Prisma.AnomalyDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.networkStats`: Exposes CRUD operations for the **NetworkStats** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more NetworkStats
    * const networkStats = await prisma.networkStats.findMany()
    * ```
    */
  get networkStats(): Prisma.NetworkStatsDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 6.17.1
   * Query Engine version: 272a37d34178c2894197e17273bf937f25acdeac
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Network: 'Network',
    Contract: 'Contract',
    Block: 'Block',
    Event: 'Event',
    FunctionCall: 'FunctionCall',
    Checkpoint: 'Checkpoint',
    Anomaly: 'Anomaly',
    NetworkStats: 'NetworkStats'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "network" | "contract" | "block" | "event" | "functionCall" | "checkpoint" | "anomaly" | "networkStats"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Network: {
        payload: Prisma.$NetworkPayload<ExtArgs>
        fields: Prisma.NetworkFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NetworkFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NetworkFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkPayload>
          }
          findFirst: {
            args: Prisma.NetworkFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NetworkFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkPayload>
          }
          findMany: {
            args: Prisma.NetworkFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkPayload>[]
          }
          create: {
            args: Prisma.NetworkCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkPayload>
          }
          createMany: {
            args: Prisma.NetworkCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.NetworkDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkPayload>
          }
          update: {
            args: Prisma.NetworkUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkPayload>
          }
          deleteMany: {
            args: Prisma.NetworkDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NetworkUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.NetworkUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkPayload>
          }
          aggregate: {
            args: Prisma.NetworkAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNetwork>
          }
          groupBy: {
            args: Prisma.NetworkGroupByArgs<ExtArgs>
            result: $Utils.Optional<NetworkGroupByOutputType>[]
          }
          count: {
            args: Prisma.NetworkCountArgs<ExtArgs>
            result: $Utils.Optional<NetworkCountAggregateOutputType> | number
          }
        }
      }
      Contract: {
        payload: Prisma.$ContractPayload<ExtArgs>
        fields: Prisma.ContractFieldRefs
        operations: {
          findUnique: {
            args: Prisma.ContractFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.ContractFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractPayload>
          }
          findFirst: {
            args: Prisma.ContractFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.ContractFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractPayload>
          }
          findMany: {
            args: Prisma.ContractFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractPayload>[]
          }
          create: {
            args: Prisma.ContractCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractPayload>
          }
          createMany: {
            args: Prisma.ContractCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.ContractDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractPayload>
          }
          update: {
            args: Prisma.ContractUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractPayload>
          }
          deleteMany: {
            args: Prisma.ContractDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.ContractUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.ContractUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$ContractPayload>
          }
          aggregate: {
            args: Prisma.ContractAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateContract>
          }
          groupBy: {
            args: Prisma.ContractGroupByArgs<ExtArgs>
            result: $Utils.Optional<ContractGroupByOutputType>[]
          }
          count: {
            args: Prisma.ContractCountArgs<ExtArgs>
            result: $Utils.Optional<ContractCountAggregateOutputType> | number
          }
        }
      }
      Block: {
        payload: Prisma.$BlockPayload<ExtArgs>
        fields: Prisma.BlockFieldRefs
        operations: {
          findUnique: {
            args: Prisma.BlockFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.BlockFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockPayload>
          }
          findFirst: {
            args: Prisma.BlockFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.BlockFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockPayload>
          }
          findMany: {
            args: Prisma.BlockFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockPayload>[]
          }
          create: {
            args: Prisma.BlockCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockPayload>
          }
          createMany: {
            args: Prisma.BlockCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.BlockDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockPayload>
          }
          update: {
            args: Prisma.BlockUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockPayload>
          }
          deleteMany: {
            args: Prisma.BlockDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.BlockUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.BlockUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$BlockPayload>
          }
          aggregate: {
            args: Prisma.BlockAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateBlock>
          }
          groupBy: {
            args: Prisma.BlockGroupByArgs<ExtArgs>
            result: $Utils.Optional<BlockGroupByOutputType>[]
          }
          count: {
            args: Prisma.BlockCountArgs<ExtArgs>
            result: $Utils.Optional<BlockCountAggregateOutputType> | number
          }
        }
      }
      Event: {
        payload: Prisma.$EventPayload<ExtArgs>
        fields: Prisma.EventFieldRefs
        operations: {
          findUnique: {
            args: Prisma.EventFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.EventFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          findFirst: {
            args: Prisma.EventFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.EventFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          findMany: {
            args: Prisma.EventFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>[]
          }
          create: {
            args: Prisma.EventCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          createMany: {
            args: Prisma.EventCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.EventDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          update: {
            args: Prisma.EventUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          deleteMany: {
            args: Prisma.EventDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.EventUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.EventUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$EventPayload>
          }
          aggregate: {
            args: Prisma.EventAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEvent>
          }
          groupBy: {
            args: Prisma.EventGroupByArgs<ExtArgs>
            result: $Utils.Optional<EventGroupByOutputType>[]
          }
          count: {
            args: Prisma.EventCountArgs<ExtArgs>
            result: $Utils.Optional<EventCountAggregateOutputType> | number
          }
        }
      }
      FunctionCall: {
        payload: Prisma.$FunctionCallPayload<ExtArgs>
        fields: Prisma.FunctionCallFieldRefs
        operations: {
          findUnique: {
            args: Prisma.FunctionCallFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionCallPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.FunctionCallFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionCallPayload>
          }
          findFirst: {
            args: Prisma.FunctionCallFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionCallPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.FunctionCallFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionCallPayload>
          }
          findMany: {
            args: Prisma.FunctionCallFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionCallPayload>[]
          }
          create: {
            args: Prisma.FunctionCallCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionCallPayload>
          }
          createMany: {
            args: Prisma.FunctionCallCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.FunctionCallDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionCallPayload>
          }
          update: {
            args: Prisma.FunctionCallUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionCallPayload>
          }
          deleteMany: {
            args: Prisma.FunctionCallDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.FunctionCallUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.FunctionCallUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$FunctionCallPayload>
          }
          aggregate: {
            args: Prisma.FunctionCallAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateFunctionCall>
          }
          groupBy: {
            args: Prisma.FunctionCallGroupByArgs<ExtArgs>
            result: $Utils.Optional<FunctionCallGroupByOutputType>[]
          }
          count: {
            args: Prisma.FunctionCallCountArgs<ExtArgs>
            result: $Utils.Optional<FunctionCallCountAggregateOutputType> | number
          }
        }
      }
      Checkpoint: {
        payload: Prisma.$CheckpointPayload<ExtArgs>
        fields: Prisma.CheckpointFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CheckpointFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CheckpointPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CheckpointFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CheckpointPayload>
          }
          findFirst: {
            args: Prisma.CheckpointFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CheckpointPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CheckpointFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CheckpointPayload>
          }
          findMany: {
            args: Prisma.CheckpointFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CheckpointPayload>[]
          }
          create: {
            args: Prisma.CheckpointCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CheckpointPayload>
          }
          createMany: {
            args: Prisma.CheckpointCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.CheckpointDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CheckpointPayload>
          }
          update: {
            args: Prisma.CheckpointUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CheckpointPayload>
          }
          deleteMany: {
            args: Prisma.CheckpointDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CheckpointUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CheckpointUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CheckpointPayload>
          }
          aggregate: {
            args: Prisma.CheckpointAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCheckpoint>
          }
          groupBy: {
            args: Prisma.CheckpointGroupByArgs<ExtArgs>
            result: $Utils.Optional<CheckpointGroupByOutputType>[]
          }
          count: {
            args: Prisma.CheckpointCountArgs<ExtArgs>
            result: $Utils.Optional<CheckpointCountAggregateOutputType> | number
          }
        }
      }
      Anomaly: {
        payload: Prisma.$AnomalyPayload<ExtArgs>
        fields: Prisma.AnomalyFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnomalyFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnomalyPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnomalyFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnomalyPayload>
          }
          findFirst: {
            args: Prisma.AnomalyFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnomalyPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnomalyFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnomalyPayload>
          }
          findMany: {
            args: Prisma.AnomalyFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnomalyPayload>[]
          }
          create: {
            args: Prisma.AnomalyCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnomalyPayload>
          }
          createMany: {
            args: Prisma.AnomalyCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.AnomalyDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnomalyPayload>
          }
          update: {
            args: Prisma.AnomalyUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnomalyPayload>
          }
          deleteMany: {
            args: Prisma.AnomalyDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnomalyUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AnomalyUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnomalyPayload>
          }
          aggregate: {
            args: Prisma.AnomalyAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnomaly>
          }
          groupBy: {
            args: Prisma.AnomalyGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnomalyGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnomalyCountArgs<ExtArgs>
            result: $Utils.Optional<AnomalyCountAggregateOutputType> | number
          }
        }
      }
      NetworkStats: {
        payload: Prisma.$NetworkStatsPayload<ExtArgs>
        fields: Prisma.NetworkStatsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.NetworkStatsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkStatsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.NetworkStatsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkStatsPayload>
          }
          findFirst: {
            args: Prisma.NetworkStatsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkStatsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.NetworkStatsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkStatsPayload>
          }
          findMany: {
            args: Prisma.NetworkStatsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkStatsPayload>[]
          }
          create: {
            args: Prisma.NetworkStatsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkStatsPayload>
          }
          createMany: {
            args: Prisma.NetworkStatsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          delete: {
            args: Prisma.NetworkStatsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkStatsPayload>
          }
          update: {
            args: Prisma.NetworkStatsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkStatsPayload>
          }
          deleteMany: {
            args: Prisma.NetworkStatsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.NetworkStatsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.NetworkStatsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$NetworkStatsPayload>
          }
          aggregate: {
            args: Prisma.NetworkStatsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateNetworkStats>
          }
          groupBy: {
            args: Prisma.NetworkStatsGroupByArgs<ExtArgs>
            result: $Utils.Optional<NetworkStatsGroupByOutputType>[]
          }
          count: {
            args: Prisma.NetworkStatsCountArgs<ExtArgs>
            result: $Utils.Optional<NetworkStatsCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory | null
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
  }
  export type GlobalOmitConfig = {
    network?: NetworkOmit
    contract?: ContractOmit
    block?: BlockOmit
    event?: EventOmit
    functionCall?: FunctionCallOmit
    checkpoint?: CheckpointOmit
    anomaly?: AnomalyOmit
    networkStats?: NetworkStatsOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type NetworkCountOutputType
   */

  export type NetworkCountOutputType = {
    contracts: number
    blocks: number
    events: number
    functionCalls: number
    checkpoints: number
    anomalies: number
    networkStats: number
  }

  export type NetworkCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contracts?: boolean | NetworkCountOutputTypeCountContractsArgs
    blocks?: boolean | NetworkCountOutputTypeCountBlocksArgs
    events?: boolean | NetworkCountOutputTypeCountEventsArgs
    functionCalls?: boolean | NetworkCountOutputTypeCountFunctionCallsArgs
    checkpoints?: boolean | NetworkCountOutputTypeCountCheckpointsArgs
    anomalies?: boolean | NetworkCountOutputTypeCountAnomaliesArgs
    networkStats?: boolean | NetworkCountOutputTypeCountNetworkStatsArgs
  }

  // Custom InputTypes
  /**
   * NetworkCountOutputType without action
   */
  export type NetworkCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkCountOutputType
     */
    select?: NetworkCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * NetworkCountOutputType without action
   */
  export type NetworkCountOutputTypeCountContractsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContractWhereInput
  }

  /**
   * NetworkCountOutputType without action
   */
  export type NetworkCountOutputTypeCountBlocksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BlockWhereInput
  }

  /**
   * NetworkCountOutputType without action
   */
  export type NetworkCountOutputTypeCountEventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EventWhereInput
  }

  /**
   * NetworkCountOutputType without action
   */
  export type NetworkCountOutputTypeCountFunctionCallsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FunctionCallWhereInput
  }

  /**
   * NetworkCountOutputType without action
   */
  export type NetworkCountOutputTypeCountCheckpointsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CheckpointWhereInput
  }

  /**
   * NetworkCountOutputType without action
   */
  export type NetworkCountOutputTypeCountAnomaliesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnomalyWhereInput
  }

  /**
   * NetworkCountOutputType without action
   */
  export type NetworkCountOutputTypeCountNetworkStatsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NetworkStatsWhereInput
  }


  /**
   * Count Type ContractCountOutputType
   */

  export type ContractCountOutputType = {
    events: number
    functionCalls: number
  }

  export type ContractCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    events?: boolean | ContractCountOutputTypeCountEventsArgs
    functionCalls?: boolean | ContractCountOutputTypeCountFunctionCallsArgs
  }

  // Custom InputTypes
  /**
   * ContractCountOutputType without action
   */
  export type ContractCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ContractCountOutputType
     */
    select?: ContractCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * ContractCountOutputType without action
   */
  export type ContractCountOutputTypeCountEventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EventWhereInput
  }

  /**
   * ContractCountOutputType without action
   */
  export type ContractCountOutputTypeCountFunctionCallsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FunctionCallWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Network
   */

  export type AggregateNetwork = {
    _count: NetworkCountAggregateOutputType | null
    _avg: NetworkAvgAggregateOutputType | null
    _sum: NetworkSumAggregateOutputType | null
    _min: NetworkMinAggregateOutputType | null
    _max: NetworkMaxAggregateOutputType | null
  }

  export type NetworkAvgAggregateOutputType = {
    id: number | null
    chainId: number | null
    startBlock: number | null
    confirmations: number | null
    scanBlockSpan: number | null
    parallelRequests: number | null
    lastBlock: number | null
  }

  export type NetworkSumAggregateOutputType = {
    id: number | null
    chainId: bigint | null
    startBlock: bigint | null
    confirmations: number | null
    scanBlockSpan: number | null
    parallelRequests: number | null
    lastBlock: bigint | null
  }

  export type NetworkMinAggregateOutputType = {
    id: number | null
    name: string | null
    chainId: bigint | null
    displayName: string | null
    startBlock: bigint | null
    confirmations: number | null
    scanBlockSpan: number | null
    parallelRequests: number | null
    isActive: boolean | null
    lastBlock: bigint | null
    lastUpdated: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type NetworkMaxAggregateOutputType = {
    id: number | null
    name: string | null
    chainId: bigint | null
    displayName: string | null
    startBlock: bigint | null
    confirmations: number | null
    scanBlockSpan: number | null
    parallelRequests: number | null
    isActive: boolean | null
    lastBlock: bigint | null
    lastUpdated: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type NetworkCountAggregateOutputType = {
    id: number
    name: number
    chainId: number
    displayName: number
    rpcUrls: number
    wsUrls: number
    startBlock: number
    confirmations: number
    scanBlockSpan: number
    parallelRequests: number
    isActive: number
    lastBlock: number
    lastUpdated: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type NetworkAvgAggregateInputType = {
    id?: true
    chainId?: true
    startBlock?: true
    confirmations?: true
    scanBlockSpan?: true
    parallelRequests?: true
    lastBlock?: true
  }

  export type NetworkSumAggregateInputType = {
    id?: true
    chainId?: true
    startBlock?: true
    confirmations?: true
    scanBlockSpan?: true
    parallelRequests?: true
    lastBlock?: true
  }

  export type NetworkMinAggregateInputType = {
    id?: true
    name?: true
    chainId?: true
    displayName?: true
    startBlock?: true
    confirmations?: true
    scanBlockSpan?: true
    parallelRequests?: true
    isActive?: true
    lastBlock?: true
    lastUpdated?: true
    createdAt?: true
    updatedAt?: true
  }

  export type NetworkMaxAggregateInputType = {
    id?: true
    name?: true
    chainId?: true
    displayName?: true
    startBlock?: true
    confirmations?: true
    scanBlockSpan?: true
    parallelRequests?: true
    isActive?: true
    lastBlock?: true
    lastUpdated?: true
    createdAt?: true
    updatedAt?: true
  }

  export type NetworkCountAggregateInputType = {
    id?: true
    name?: true
    chainId?: true
    displayName?: true
    rpcUrls?: true
    wsUrls?: true
    startBlock?: true
    confirmations?: true
    scanBlockSpan?: true
    parallelRequests?: true
    isActive?: true
    lastBlock?: true
    lastUpdated?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type NetworkAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Network to aggregate.
     */
    where?: NetworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Networks to fetch.
     */
    orderBy?: NetworkOrderByWithRelationInput | NetworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NetworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Networks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Networks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Networks
    **/
    _count?: true | NetworkCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NetworkAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NetworkSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NetworkMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NetworkMaxAggregateInputType
  }

  export type GetNetworkAggregateType<T extends NetworkAggregateArgs> = {
        [P in keyof T & keyof AggregateNetwork]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNetwork[P]>
      : GetScalarType<T[P], AggregateNetwork[P]>
  }




  export type NetworkGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NetworkWhereInput
    orderBy?: NetworkOrderByWithAggregationInput | NetworkOrderByWithAggregationInput[]
    by: NetworkScalarFieldEnum[] | NetworkScalarFieldEnum
    having?: NetworkScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NetworkCountAggregateInputType | true
    _avg?: NetworkAvgAggregateInputType
    _sum?: NetworkSumAggregateInputType
    _min?: NetworkMinAggregateInputType
    _max?: NetworkMaxAggregateInputType
  }

  export type NetworkGroupByOutputType = {
    id: number
    name: string
    chainId: bigint
    displayName: string
    rpcUrls: JsonValue
    wsUrls: JsonValue | null
    startBlock: bigint
    confirmations: number
    scanBlockSpan: number
    parallelRequests: number
    isActive: boolean
    lastBlock: bigint | null
    lastUpdated: Date
    createdAt: Date
    updatedAt: Date
    _count: NetworkCountAggregateOutputType | null
    _avg: NetworkAvgAggregateOutputType | null
    _sum: NetworkSumAggregateOutputType | null
    _min: NetworkMinAggregateOutputType | null
    _max: NetworkMaxAggregateOutputType | null
  }

  type GetNetworkGroupByPayload<T extends NetworkGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NetworkGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NetworkGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NetworkGroupByOutputType[P]>
            : GetScalarType<T[P], NetworkGroupByOutputType[P]>
        }
      >
    >


  export type NetworkSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    chainId?: boolean
    displayName?: boolean
    rpcUrls?: boolean
    wsUrls?: boolean
    startBlock?: boolean
    confirmations?: boolean
    scanBlockSpan?: boolean
    parallelRequests?: boolean
    isActive?: boolean
    lastBlock?: boolean
    lastUpdated?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    contracts?: boolean | Network$contractsArgs<ExtArgs>
    blocks?: boolean | Network$blocksArgs<ExtArgs>
    events?: boolean | Network$eventsArgs<ExtArgs>
    functionCalls?: boolean | Network$functionCallsArgs<ExtArgs>
    checkpoints?: boolean | Network$checkpointsArgs<ExtArgs>
    anomalies?: boolean | Network$anomaliesArgs<ExtArgs>
    networkStats?: boolean | Network$networkStatsArgs<ExtArgs>
    _count?: boolean | NetworkCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["network"]>



  export type NetworkSelectScalar = {
    id?: boolean
    name?: boolean
    chainId?: boolean
    displayName?: boolean
    rpcUrls?: boolean
    wsUrls?: boolean
    startBlock?: boolean
    confirmations?: boolean
    scanBlockSpan?: boolean
    parallelRequests?: boolean
    isActive?: boolean
    lastBlock?: boolean
    lastUpdated?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type NetworkOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "chainId" | "displayName" | "rpcUrls" | "wsUrls" | "startBlock" | "confirmations" | "scanBlockSpan" | "parallelRequests" | "isActive" | "lastBlock" | "lastUpdated" | "createdAt" | "updatedAt", ExtArgs["result"]["network"]>
  export type NetworkInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    contracts?: boolean | Network$contractsArgs<ExtArgs>
    blocks?: boolean | Network$blocksArgs<ExtArgs>
    events?: boolean | Network$eventsArgs<ExtArgs>
    functionCalls?: boolean | Network$functionCallsArgs<ExtArgs>
    checkpoints?: boolean | Network$checkpointsArgs<ExtArgs>
    anomalies?: boolean | Network$anomaliesArgs<ExtArgs>
    networkStats?: boolean | Network$networkStatsArgs<ExtArgs>
    _count?: boolean | NetworkCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $NetworkPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Network"
    objects: {
      contracts: Prisma.$ContractPayload<ExtArgs>[]
      blocks: Prisma.$BlockPayload<ExtArgs>[]
      events: Prisma.$EventPayload<ExtArgs>[]
      functionCalls: Prisma.$FunctionCallPayload<ExtArgs>[]
      checkpoints: Prisma.$CheckpointPayload<ExtArgs>[]
      anomalies: Prisma.$AnomalyPayload<ExtArgs>[]
      networkStats: Prisma.$NetworkStatsPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      chainId: bigint
      displayName: string
      rpcUrls: Prisma.JsonValue
      wsUrls: Prisma.JsonValue | null
      startBlock: bigint
      confirmations: number
      scanBlockSpan: number
      parallelRequests: number
      isActive: boolean
      lastBlock: bigint | null
      lastUpdated: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["network"]>
    composites: {}
  }

  type NetworkGetPayload<S extends boolean | null | undefined | NetworkDefaultArgs> = $Result.GetResult<Prisma.$NetworkPayload, S>

  type NetworkCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NetworkFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NetworkCountAggregateInputType | true
    }

  export interface NetworkDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Network'], meta: { name: 'Network' } }
    /**
     * Find zero or one Network that matches the filter.
     * @param {NetworkFindUniqueArgs} args - Arguments to find a Network
     * @example
     * // Get one Network
     * const network = await prisma.network.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NetworkFindUniqueArgs>(args: SelectSubset<T, NetworkFindUniqueArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Network that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NetworkFindUniqueOrThrowArgs} args - Arguments to find a Network
     * @example
     * // Get one Network
     * const network = await prisma.network.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NetworkFindUniqueOrThrowArgs>(args: SelectSubset<T, NetworkFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Network that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkFindFirstArgs} args - Arguments to find a Network
     * @example
     * // Get one Network
     * const network = await prisma.network.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NetworkFindFirstArgs>(args?: SelectSubset<T, NetworkFindFirstArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Network that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkFindFirstOrThrowArgs} args - Arguments to find a Network
     * @example
     * // Get one Network
     * const network = await prisma.network.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NetworkFindFirstOrThrowArgs>(args?: SelectSubset<T, NetworkFindFirstOrThrowArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Networks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Networks
     * const networks = await prisma.network.findMany()
     * 
     * // Get first 10 Networks
     * const networks = await prisma.network.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const networkWithIdOnly = await prisma.network.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NetworkFindManyArgs>(args?: SelectSubset<T, NetworkFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Network.
     * @param {NetworkCreateArgs} args - Arguments to create a Network.
     * @example
     * // Create one Network
     * const Network = await prisma.network.create({
     *   data: {
     *     // ... data to create a Network
     *   }
     * })
     * 
     */
    create<T extends NetworkCreateArgs>(args: SelectSubset<T, NetworkCreateArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Networks.
     * @param {NetworkCreateManyArgs} args - Arguments to create many Networks.
     * @example
     * // Create many Networks
     * const network = await prisma.network.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NetworkCreateManyArgs>(args?: SelectSubset<T, NetworkCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Network.
     * @param {NetworkDeleteArgs} args - Arguments to delete one Network.
     * @example
     * // Delete one Network
     * const Network = await prisma.network.delete({
     *   where: {
     *     // ... filter to delete one Network
     *   }
     * })
     * 
     */
    delete<T extends NetworkDeleteArgs>(args: SelectSubset<T, NetworkDeleteArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Network.
     * @param {NetworkUpdateArgs} args - Arguments to update one Network.
     * @example
     * // Update one Network
     * const network = await prisma.network.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NetworkUpdateArgs>(args: SelectSubset<T, NetworkUpdateArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Networks.
     * @param {NetworkDeleteManyArgs} args - Arguments to filter Networks to delete.
     * @example
     * // Delete a few Networks
     * const { count } = await prisma.network.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NetworkDeleteManyArgs>(args?: SelectSubset<T, NetworkDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Networks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Networks
     * const network = await prisma.network.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NetworkUpdateManyArgs>(args: SelectSubset<T, NetworkUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Network.
     * @param {NetworkUpsertArgs} args - Arguments to update or create a Network.
     * @example
     * // Update or create a Network
     * const network = await prisma.network.upsert({
     *   create: {
     *     // ... data to create a Network
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Network we want to update
     *   }
     * })
     */
    upsert<T extends NetworkUpsertArgs>(args: SelectSubset<T, NetworkUpsertArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Networks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkCountArgs} args - Arguments to filter Networks to count.
     * @example
     * // Count the number of Networks
     * const count = await prisma.network.count({
     *   where: {
     *     // ... the filter for the Networks we want to count
     *   }
     * })
    **/
    count<T extends NetworkCountArgs>(
      args?: Subset<T, NetworkCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NetworkCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Network.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NetworkAggregateArgs>(args: Subset<T, NetworkAggregateArgs>): Prisma.PrismaPromise<GetNetworkAggregateType<T>>

    /**
     * Group by Network.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NetworkGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NetworkGroupByArgs['orderBy'] }
        : { orderBy?: NetworkGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NetworkGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNetworkGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Network model
   */
  readonly fields: NetworkFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Network.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NetworkClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    contracts<T extends Network$contractsArgs<ExtArgs> = {}>(args?: Subset<T, Network$contractsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    blocks<T extends Network$blocksArgs<ExtArgs> = {}>(args?: Subset<T, Network$blocksArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BlockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    events<T extends Network$eventsArgs<ExtArgs> = {}>(args?: Subset<T, Network$eventsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    functionCalls<T extends Network$functionCallsArgs<ExtArgs> = {}>(args?: Subset<T, Network$functionCallsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    checkpoints<T extends Network$checkpointsArgs<ExtArgs> = {}>(args?: Subset<T, Network$checkpointsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CheckpointPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    anomalies<T extends Network$anomaliesArgs<ExtArgs> = {}>(args?: Subset<T, Network$anomaliesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnomalyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    networkStats<T extends Network$networkStatsArgs<ExtArgs> = {}>(args?: Subset<T, Network$networkStatsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NetworkStatsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Network model
   */
  interface NetworkFieldRefs {
    readonly id: FieldRef<"Network", 'Int'>
    readonly name: FieldRef<"Network", 'String'>
    readonly chainId: FieldRef<"Network", 'BigInt'>
    readonly displayName: FieldRef<"Network", 'String'>
    readonly rpcUrls: FieldRef<"Network", 'Json'>
    readonly wsUrls: FieldRef<"Network", 'Json'>
    readonly startBlock: FieldRef<"Network", 'BigInt'>
    readonly confirmations: FieldRef<"Network", 'Int'>
    readonly scanBlockSpan: FieldRef<"Network", 'Int'>
    readonly parallelRequests: FieldRef<"Network", 'Int'>
    readonly isActive: FieldRef<"Network", 'Boolean'>
    readonly lastBlock: FieldRef<"Network", 'BigInt'>
    readonly lastUpdated: FieldRef<"Network", 'DateTime'>
    readonly createdAt: FieldRef<"Network", 'DateTime'>
    readonly updatedAt: FieldRef<"Network", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Network findUnique
   */
  export type NetworkFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Network
     */
    select?: NetworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Network
     */
    omit?: NetworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkInclude<ExtArgs> | null
    /**
     * Filter, which Network to fetch.
     */
    where: NetworkWhereUniqueInput
  }

  /**
   * Network findUniqueOrThrow
   */
  export type NetworkFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Network
     */
    select?: NetworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Network
     */
    omit?: NetworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkInclude<ExtArgs> | null
    /**
     * Filter, which Network to fetch.
     */
    where: NetworkWhereUniqueInput
  }

  /**
   * Network findFirst
   */
  export type NetworkFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Network
     */
    select?: NetworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Network
     */
    omit?: NetworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkInclude<ExtArgs> | null
    /**
     * Filter, which Network to fetch.
     */
    where?: NetworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Networks to fetch.
     */
    orderBy?: NetworkOrderByWithRelationInput | NetworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Networks.
     */
    cursor?: NetworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Networks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Networks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Networks.
     */
    distinct?: NetworkScalarFieldEnum | NetworkScalarFieldEnum[]
  }

  /**
   * Network findFirstOrThrow
   */
  export type NetworkFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Network
     */
    select?: NetworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Network
     */
    omit?: NetworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkInclude<ExtArgs> | null
    /**
     * Filter, which Network to fetch.
     */
    where?: NetworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Networks to fetch.
     */
    orderBy?: NetworkOrderByWithRelationInput | NetworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Networks.
     */
    cursor?: NetworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Networks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Networks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Networks.
     */
    distinct?: NetworkScalarFieldEnum | NetworkScalarFieldEnum[]
  }

  /**
   * Network findMany
   */
  export type NetworkFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Network
     */
    select?: NetworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Network
     */
    omit?: NetworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkInclude<ExtArgs> | null
    /**
     * Filter, which Networks to fetch.
     */
    where?: NetworkWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Networks to fetch.
     */
    orderBy?: NetworkOrderByWithRelationInput | NetworkOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Networks.
     */
    cursor?: NetworkWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Networks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Networks.
     */
    skip?: number
    distinct?: NetworkScalarFieldEnum | NetworkScalarFieldEnum[]
  }

  /**
   * Network create
   */
  export type NetworkCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Network
     */
    select?: NetworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Network
     */
    omit?: NetworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkInclude<ExtArgs> | null
    /**
     * The data needed to create a Network.
     */
    data: XOR<NetworkCreateInput, NetworkUncheckedCreateInput>
  }

  /**
   * Network createMany
   */
  export type NetworkCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Networks.
     */
    data: NetworkCreateManyInput | NetworkCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Network update
   */
  export type NetworkUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Network
     */
    select?: NetworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Network
     */
    omit?: NetworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkInclude<ExtArgs> | null
    /**
     * The data needed to update a Network.
     */
    data: XOR<NetworkUpdateInput, NetworkUncheckedUpdateInput>
    /**
     * Choose, which Network to update.
     */
    where: NetworkWhereUniqueInput
  }

  /**
   * Network updateMany
   */
  export type NetworkUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Networks.
     */
    data: XOR<NetworkUpdateManyMutationInput, NetworkUncheckedUpdateManyInput>
    /**
     * Filter which Networks to update
     */
    where?: NetworkWhereInput
    /**
     * Limit how many Networks to update.
     */
    limit?: number
  }

  /**
   * Network upsert
   */
  export type NetworkUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Network
     */
    select?: NetworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Network
     */
    omit?: NetworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkInclude<ExtArgs> | null
    /**
     * The filter to search for the Network to update in case it exists.
     */
    where: NetworkWhereUniqueInput
    /**
     * In case the Network found by the `where` argument doesn't exist, create a new Network with this data.
     */
    create: XOR<NetworkCreateInput, NetworkUncheckedCreateInput>
    /**
     * In case the Network was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NetworkUpdateInput, NetworkUncheckedUpdateInput>
  }

  /**
   * Network delete
   */
  export type NetworkDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Network
     */
    select?: NetworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Network
     */
    omit?: NetworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkInclude<ExtArgs> | null
    /**
     * Filter which Network to delete.
     */
    where: NetworkWhereUniqueInput
  }

  /**
   * Network deleteMany
   */
  export type NetworkDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Networks to delete
     */
    where?: NetworkWhereInput
    /**
     * Limit how many Networks to delete.
     */
    limit?: number
  }

  /**
   * Network.contracts
   */
  export type Network$contractsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
    where?: ContractWhereInput
    orderBy?: ContractOrderByWithRelationInput | ContractOrderByWithRelationInput[]
    cursor?: ContractWhereUniqueInput
    take?: number
    skip?: number
    distinct?: ContractScalarFieldEnum | ContractScalarFieldEnum[]
  }

  /**
   * Network.blocks
   */
  export type Network$blocksArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
    where?: BlockWhereInput
    orderBy?: BlockOrderByWithRelationInput | BlockOrderByWithRelationInput[]
    cursor?: BlockWhereUniqueInput
    take?: number
    skip?: number
    distinct?: BlockScalarFieldEnum | BlockScalarFieldEnum[]
  }

  /**
   * Network.events
   */
  export type Network$eventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    where?: EventWhereInput
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    cursor?: EventWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Network.functionCalls
   */
  export type Network$functionCallsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    where?: FunctionCallWhereInput
    orderBy?: FunctionCallOrderByWithRelationInput | FunctionCallOrderByWithRelationInput[]
    cursor?: FunctionCallWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FunctionCallScalarFieldEnum | FunctionCallScalarFieldEnum[]
  }

  /**
   * Network.checkpoints
   */
  export type Network$checkpointsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
    where?: CheckpointWhereInput
    orderBy?: CheckpointOrderByWithRelationInput | CheckpointOrderByWithRelationInput[]
    cursor?: CheckpointWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CheckpointScalarFieldEnum | CheckpointScalarFieldEnum[]
  }

  /**
   * Network.anomalies
   */
  export type Network$anomaliesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
    where?: AnomalyWhereInput
    orderBy?: AnomalyOrderByWithRelationInput | AnomalyOrderByWithRelationInput[]
    cursor?: AnomalyWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnomalyScalarFieldEnum | AnomalyScalarFieldEnum[]
  }

  /**
   * Network.networkStats
   */
  export type Network$networkStatsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
    where?: NetworkStatsWhereInput
    orderBy?: NetworkStatsOrderByWithRelationInput | NetworkStatsOrderByWithRelationInput[]
    cursor?: NetworkStatsWhereUniqueInput
    take?: number
    skip?: number
    distinct?: NetworkStatsScalarFieldEnum | NetworkStatsScalarFieldEnum[]
  }

  /**
   * Network without action
   */
  export type NetworkDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Network
     */
    select?: NetworkSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Network
     */
    omit?: NetworkOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkInclude<ExtArgs> | null
  }


  /**
   * Model Contract
   */

  export type AggregateContract = {
    _count: ContractCountAggregateOutputType | null
    _avg: ContractAvgAggregateOutputType | null
    _sum: ContractSumAggregateOutputType | null
    _min: ContractMinAggregateOutputType | null
    _max: ContractMaxAggregateOutputType | null
  }

  export type ContractAvgAggregateOutputType = {
    id: number | null
    networkId: number | null
  }

  export type ContractSumAggregateOutputType = {
    id: number | null
    networkId: number | null
  }

  export type ContractMinAggregateOutputType = {
    id: number | null
    networkId: number | null
    address: string | null
    name: string | null
    abiVersion: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ContractMaxAggregateOutputType = {
    id: number | null
    networkId: number | null
    address: string | null
    name: string | null
    abiVersion: string | null
    isActive: boolean | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type ContractCountAggregateOutputType = {
    id: number
    networkId: number
    address: number
    name: number
    abiVersion: number
    isActive: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type ContractAvgAggregateInputType = {
    id?: true
    networkId?: true
  }

  export type ContractSumAggregateInputType = {
    id?: true
    networkId?: true
  }

  export type ContractMinAggregateInputType = {
    id?: true
    networkId?: true
    address?: true
    name?: true
    abiVersion?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ContractMaxAggregateInputType = {
    id?: true
    networkId?: true
    address?: true
    name?: true
    abiVersion?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
  }

  export type ContractCountAggregateInputType = {
    id?: true
    networkId?: true
    address?: true
    name?: true
    abiVersion?: true
    isActive?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type ContractAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contract to aggregate.
     */
    where?: ContractWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contracts to fetch.
     */
    orderBy?: ContractOrderByWithRelationInput | ContractOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: ContractWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contracts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contracts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Contracts
    **/
    _count?: true | ContractCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: ContractAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: ContractSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: ContractMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: ContractMaxAggregateInputType
  }

  export type GetContractAggregateType<T extends ContractAggregateArgs> = {
        [P in keyof T & keyof AggregateContract]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateContract[P]>
      : GetScalarType<T[P], AggregateContract[P]>
  }




  export type ContractGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: ContractWhereInput
    orderBy?: ContractOrderByWithAggregationInput | ContractOrderByWithAggregationInput[]
    by: ContractScalarFieldEnum[] | ContractScalarFieldEnum
    having?: ContractScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: ContractCountAggregateInputType | true
    _avg?: ContractAvgAggregateInputType
    _sum?: ContractSumAggregateInputType
    _min?: ContractMinAggregateInputType
    _max?: ContractMaxAggregateInputType
  }

  export type ContractGroupByOutputType = {
    id: number
    networkId: number
    address: string
    name: string
    abiVersion: string
    isActive: boolean
    createdAt: Date
    updatedAt: Date
    _count: ContractCountAggregateOutputType | null
    _avg: ContractAvgAggregateOutputType | null
    _sum: ContractSumAggregateOutputType | null
    _min: ContractMinAggregateOutputType | null
    _max: ContractMaxAggregateOutputType | null
  }

  type GetContractGroupByPayload<T extends ContractGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<ContractGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof ContractGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], ContractGroupByOutputType[P]>
            : GetScalarType<T[P], ContractGroupByOutputType[P]>
        }
      >
    >


  export type ContractSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    networkId?: boolean
    address?: boolean
    name?: boolean
    abiVersion?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    network?: boolean | NetworkDefaultArgs<ExtArgs>
    events?: boolean | Contract$eventsArgs<ExtArgs>
    functionCalls?: boolean | Contract$functionCallsArgs<ExtArgs>
    _count?: boolean | ContractCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["contract"]>



  export type ContractSelectScalar = {
    id?: boolean
    networkId?: boolean
    address?: boolean
    name?: boolean
    abiVersion?: boolean
    isActive?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type ContractOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "networkId" | "address" | "name" | "abiVersion" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["contract"]>
  export type ContractInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    network?: boolean | NetworkDefaultArgs<ExtArgs>
    events?: boolean | Contract$eventsArgs<ExtArgs>
    functionCalls?: boolean | Contract$functionCallsArgs<ExtArgs>
    _count?: boolean | ContractCountOutputTypeDefaultArgs<ExtArgs>
  }

  export type $ContractPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Contract"
    objects: {
      network: Prisma.$NetworkPayload<ExtArgs>
      events: Prisma.$EventPayload<ExtArgs>[]
      functionCalls: Prisma.$FunctionCallPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      networkId: number
      address: string
      name: string
      abiVersion: string
      isActive: boolean
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["contract"]>
    composites: {}
  }

  type ContractGetPayload<S extends boolean | null | undefined | ContractDefaultArgs> = $Result.GetResult<Prisma.$ContractPayload, S>

  type ContractCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<ContractFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: ContractCountAggregateInputType | true
    }

  export interface ContractDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Contract'], meta: { name: 'Contract' } }
    /**
     * Find zero or one Contract that matches the filter.
     * @param {ContractFindUniqueArgs} args - Arguments to find a Contract
     * @example
     * // Get one Contract
     * const contract = await prisma.contract.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ContractFindUniqueArgs>(args: SelectSubset<T, ContractFindUniqueArgs<ExtArgs>>): Prisma__ContractClient<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Contract that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ContractFindUniqueOrThrowArgs} args - Arguments to find a Contract
     * @example
     * // Get one Contract
     * const contract = await prisma.contract.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ContractFindUniqueOrThrowArgs>(args: SelectSubset<T, ContractFindUniqueOrThrowArgs<ExtArgs>>): Prisma__ContractClient<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Contract that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractFindFirstArgs} args - Arguments to find a Contract
     * @example
     * // Get one Contract
     * const contract = await prisma.contract.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ContractFindFirstArgs>(args?: SelectSubset<T, ContractFindFirstArgs<ExtArgs>>): Prisma__ContractClient<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Contract that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractFindFirstOrThrowArgs} args - Arguments to find a Contract
     * @example
     * // Get one Contract
     * const contract = await prisma.contract.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ContractFindFirstOrThrowArgs>(args?: SelectSubset<T, ContractFindFirstOrThrowArgs<ExtArgs>>): Prisma__ContractClient<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Contracts that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Contracts
     * const contracts = await prisma.contract.findMany()
     * 
     * // Get first 10 Contracts
     * const contracts = await prisma.contract.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const contractWithIdOnly = await prisma.contract.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends ContractFindManyArgs>(args?: SelectSubset<T, ContractFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Contract.
     * @param {ContractCreateArgs} args - Arguments to create a Contract.
     * @example
     * // Create one Contract
     * const Contract = await prisma.contract.create({
     *   data: {
     *     // ... data to create a Contract
     *   }
     * })
     * 
     */
    create<T extends ContractCreateArgs>(args: SelectSubset<T, ContractCreateArgs<ExtArgs>>): Prisma__ContractClient<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Contracts.
     * @param {ContractCreateManyArgs} args - Arguments to create many Contracts.
     * @example
     * // Create many Contracts
     * const contract = await prisma.contract.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends ContractCreateManyArgs>(args?: SelectSubset<T, ContractCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Contract.
     * @param {ContractDeleteArgs} args - Arguments to delete one Contract.
     * @example
     * // Delete one Contract
     * const Contract = await prisma.contract.delete({
     *   where: {
     *     // ... filter to delete one Contract
     *   }
     * })
     * 
     */
    delete<T extends ContractDeleteArgs>(args: SelectSubset<T, ContractDeleteArgs<ExtArgs>>): Prisma__ContractClient<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Contract.
     * @param {ContractUpdateArgs} args - Arguments to update one Contract.
     * @example
     * // Update one Contract
     * const contract = await prisma.contract.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends ContractUpdateArgs>(args: SelectSubset<T, ContractUpdateArgs<ExtArgs>>): Prisma__ContractClient<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Contracts.
     * @param {ContractDeleteManyArgs} args - Arguments to filter Contracts to delete.
     * @example
     * // Delete a few Contracts
     * const { count } = await prisma.contract.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends ContractDeleteManyArgs>(args?: SelectSubset<T, ContractDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Contracts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Contracts
     * const contract = await prisma.contract.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends ContractUpdateManyArgs>(args: SelectSubset<T, ContractUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Contract.
     * @param {ContractUpsertArgs} args - Arguments to update or create a Contract.
     * @example
     * // Update or create a Contract
     * const contract = await prisma.contract.upsert({
     *   create: {
     *     // ... data to create a Contract
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Contract we want to update
     *   }
     * })
     */
    upsert<T extends ContractUpsertArgs>(args: SelectSubset<T, ContractUpsertArgs<ExtArgs>>): Prisma__ContractClient<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Contracts.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractCountArgs} args - Arguments to filter Contracts to count.
     * @example
     * // Count the number of Contracts
     * const count = await prisma.contract.count({
     *   where: {
     *     // ... the filter for the Contracts we want to count
     *   }
     * })
    **/
    count<T extends ContractCountArgs>(
      args?: Subset<T, ContractCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], ContractCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Contract.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends ContractAggregateArgs>(args: Subset<T, ContractAggregateArgs>): Prisma.PrismaPromise<GetContractAggregateType<T>>

    /**
     * Group by Contract.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ContractGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends ContractGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: ContractGroupByArgs['orderBy'] }
        : { orderBy?: ContractGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, ContractGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetContractGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Contract model
   */
  readonly fields: ContractFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Contract.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__ContractClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    network<T extends NetworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NetworkDefaultArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    events<T extends Contract$eventsArgs<ExtArgs> = {}>(args?: Subset<T, Contract$eventsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    functionCalls<T extends Contract$functionCallsArgs<ExtArgs> = {}>(args?: Subset<T, Contract$functionCallsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Contract model
   */
  interface ContractFieldRefs {
    readonly id: FieldRef<"Contract", 'Int'>
    readonly networkId: FieldRef<"Contract", 'Int'>
    readonly address: FieldRef<"Contract", 'String'>
    readonly name: FieldRef<"Contract", 'String'>
    readonly abiVersion: FieldRef<"Contract", 'String'>
    readonly isActive: FieldRef<"Contract", 'Boolean'>
    readonly createdAt: FieldRef<"Contract", 'DateTime'>
    readonly updatedAt: FieldRef<"Contract", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Contract findUnique
   */
  export type ContractFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
    /**
     * Filter, which Contract to fetch.
     */
    where: ContractWhereUniqueInput
  }

  /**
   * Contract findUniqueOrThrow
   */
  export type ContractFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
    /**
     * Filter, which Contract to fetch.
     */
    where: ContractWhereUniqueInput
  }

  /**
   * Contract findFirst
   */
  export type ContractFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
    /**
     * Filter, which Contract to fetch.
     */
    where?: ContractWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contracts to fetch.
     */
    orderBy?: ContractOrderByWithRelationInput | ContractOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contracts.
     */
    cursor?: ContractWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contracts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contracts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contracts.
     */
    distinct?: ContractScalarFieldEnum | ContractScalarFieldEnum[]
  }

  /**
   * Contract findFirstOrThrow
   */
  export type ContractFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
    /**
     * Filter, which Contract to fetch.
     */
    where?: ContractWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contracts to fetch.
     */
    orderBy?: ContractOrderByWithRelationInput | ContractOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Contracts.
     */
    cursor?: ContractWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contracts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contracts.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Contracts.
     */
    distinct?: ContractScalarFieldEnum | ContractScalarFieldEnum[]
  }

  /**
   * Contract findMany
   */
  export type ContractFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
    /**
     * Filter, which Contracts to fetch.
     */
    where?: ContractWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Contracts to fetch.
     */
    orderBy?: ContractOrderByWithRelationInput | ContractOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Contracts.
     */
    cursor?: ContractWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Contracts from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Contracts.
     */
    skip?: number
    distinct?: ContractScalarFieldEnum | ContractScalarFieldEnum[]
  }

  /**
   * Contract create
   */
  export type ContractCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
    /**
     * The data needed to create a Contract.
     */
    data: XOR<ContractCreateInput, ContractUncheckedCreateInput>
  }

  /**
   * Contract createMany
   */
  export type ContractCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Contracts.
     */
    data: ContractCreateManyInput | ContractCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Contract update
   */
  export type ContractUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
    /**
     * The data needed to update a Contract.
     */
    data: XOR<ContractUpdateInput, ContractUncheckedUpdateInput>
    /**
     * Choose, which Contract to update.
     */
    where: ContractWhereUniqueInput
  }

  /**
   * Contract updateMany
   */
  export type ContractUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Contracts.
     */
    data: XOR<ContractUpdateManyMutationInput, ContractUncheckedUpdateManyInput>
    /**
     * Filter which Contracts to update
     */
    where?: ContractWhereInput
    /**
     * Limit how many Contracts to update.
     */
    limit?: number
  }

  /**
   * Contract upsert
   */
  export type ContractUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
    /**
     * The filter to search for the Contract to update in case it exists.
     */
    where: ContractWhereUniqueInput
    /**
     * In case the Contract found by the `where` argument doesn't exist, create a new Contract with this data.
     */
    create: XOR<ContractCreateInput, ContractUncheckedCreateInput>
    /**
     * In case the Contract was found with the provided `where` argument, update it with this data.
     */
    update: XOR<ContractUpdateInput, ContractUncheckedUpdateInput>
  }

  /**
   * Contract delete
   */
  export type ContractDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
    /**
     * Filter which Contract to delete.
     */
    where: ContractWhereUniqueInput
  }

  /**
   * Contract deleteMany
   */
  export type ContractDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Contracts to delete
     */
    where?: ContractWhereInput
    /**
     * Limit how many Contracts to delete.
     */
    limit?: number
  }

  /**
   * Contract.events
   */
  export type Contract$eventsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    where?: EventWhereInput
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    cursor?: EventWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Contract.functionCalls
   */
  export type Contract$functionCallsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    where?: FunctionCallWhereInput
    orderBy?: FunctionCallOrderByWithRelationInput | FunctionCallOrderByWithRelationInput[]
    cursor?: FunctionCallWhereUniqueInput
    take?: number
    skip?: number
    distinct?: FunctionCallScalarFieldEnum | FunctionCallScalarFieldEnum[]
  }

  /**
   * Contract without action
   */
  export type ContractDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Contract
     */
    select?: ContractSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Contract
     */
    omit?: ContractOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: ContractInclude<ExtArgs> | null
  }


  /**
   * Model Block
   */

  export type AggregateBlock = {
    _count: BlockCountAggregateOutputType | null
    _avg: BlockAvgAggregateOutputType | null
    _sum: BlockSumAggregateOutputType | null
    _min: BlockMinAggregateOutputType | null
    _max: BlockMaxAggregateOutputType | null
  }

  export type BlockAvgAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: number | null
    gasUsed: number | null
    gasLimit: number | null
    size: number | null
    txCount: number | null
  }

  export type BlockSumAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: bigint | null
    gasUsed: bigint | null
    gasLimit: bigint | null
    size: number | null
    txCount: number | null
  }

  export type BlockMinAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: bigint | null
    blockHash: string | null
    parentHash: string | null
    timestamp: Date | null
    finalized: boolean | null
    gasUsed: bigint | null
    gasLimit: bigint | null
    size: number | null
    txCount: number | null
    createdAt: Date | null
  }

  export type BlockMaxAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: bigint | null
    blockHash: string | null
    parentHash: string | null
    timestamp: Date | null
    finalized: boolean | null
    gasUsed: bigint | null
    gasLimit: bigint | null
    size: number | null
    txCount: number | null
    createdAt: Date | null
  }

  export type BlockCountAggregateOutputType = {
    id: number
    networkId: number
    blockNumber: number
    blockHash: number
    parentHash: number
    timestamp: number
    finalized: number
    gasUsed: number
    gasLimit: number
    size: number
    txCount: number
    createdAt: number
    _all: number
  }


  export type BlockAvgAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    gasUsed?: true
    gasLimit?: true
    size?: true
    txCount?: true
  }

  export type BlockSumAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    gasUsed?: true
    gasLimit?: true
    size?: true
    txCount?: true
  }

  export type BlockMinAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    blockHash?: true
    parentHash?: true
    timestamp?: true
    finalized?: true
    gasUsed?: true
    gasLimit?: true
    size?: true
    txCount?: true
    createdAt?: true
  }

  export type BlockMaxAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    blockHash?: true
    parentHash?: true
    timestamp?: true
    finalized?: true
    gasUsed?: true
    gasLimit?: true
    size?: true
    txCount?: true
    createdAt?: true
  }

  export type BlockCountAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    blockHash?: true
    parentHash?: true
    timestamp?: true
    finalized?: true
    gasUsed?: true
    gasLimit?: true
    size?: true
    txCount?: true
    createdAt?: true
    _all?: true
  }

  export type BlockAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Block to aggregate.
     */
    where?: BlockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Blocks to fetch.
     */
    orderBy?: BlockOrderByWithRelationInput | BlockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: BlockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Blocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Blocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Blocks
    **/
    _count?: true | BlockCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: BlockAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: BlockSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: BlockMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: BlockMaxAggregateInputType
  }

  export type GetBlockAggregateType<T extends BlockAggregateArgs> = {
        [P in keyof T & keyof AggregateBlock]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateBlock[P]>
      : GetScalarType<T[P], AggregateBlock[P]>
  }




  export type BlockGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: BlockWhereInput
    orderBy?: BlockOrderByWithAggregationInput | BlockOrderByWithAggregationInput[]
    by: BlockScalarFieldEnum[] | BlockScalarFieldEnum
    having?: BlockScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: BlockCountAggregateInputType | true
    _avg?: BlockAvgAggregateInputType
    _sum?: BlockSumAggregateInputType
    _min?: BlockMinAggregateInputType
    _max?: BlockMaxAggregateInputType
  }

  export type BlockGroupByOutputType = {
    id: number
    networkId: number
    blockNumber: bigint
    blockHash: string
    parentHash: string
    timestamp: Date
    finalized: boolean
    gasUsed: bigint | null
    gasLimit: bigint | null
    size: number | null
    txCount: number | null
    createdAt: Date
    _count: BlockCountAggregateOutputType | null
    _avg: BlockAvgAggregateOutputType | null
    _sum: BlockSumAggregateOutputType | null
    _min: BlockMinAggregateOutputType | null
    _max: BlockMaxAggregateOutputType | null
  }

  type GetBlockGroupByPayload<T extends BlockGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<BlockGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof BlockGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], BlockGroupByOutputType[P]>
            : GetScalarType<T[P], BlockGroupByOutputType[P]>
        }
      >
    >


  export type BlockSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    networkId?: boolean
    blockNumber?: boolean
    blockHash?: boolean
    parentHash?: boolean
    timestamp?: boolean
    finalized?: boolean
    gasUsed?: boolean
    gasLimit?: boolean
    size?: boolean
    txCount?: boolean
    createdAt?: boolean
    network?: boolean | NetworkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["block"]>



  export type BlockSelectScalar = {
    id?: boolean
    networkId?: boolean
    blockNumber?: boolean
    blockHash?: boolean
    parentHash?: boolean
    timestamp?: boolean
    finalized?: boolean
    gasUsed?: boolean
    gasLimit?: boolean
    size?: boolean
    txCount?: boolean
    createdAt?: boolean
  }

  export type BlockOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "networkId" | "blockNumber" | "blockHash" | "parentHash" | "timestamp" | "finalized" | "gasUsed" | "gasLimit" | "size" | "txCount" | "createdAt", ExtArgs["result"]["block"]>
  export type BlockInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    network?: boolean | NetworkDefaultArgs<ExtArgs>
  }

  export type $BlockPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Block"
    objects: {
      network: Prisma.$NetworkPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      networkId: number
      blockNumber: bigint
      blockHash: string
      parentHash: string
      timestamp: Date
      finalized: boolean
      gasUsed: bigint | null
      gasLimit: bigint | null
      size: number | null
      txCount: number | null
      createdAt: Date
    }, ExtArgs["result"]["block"]>
    composites: {}
  }

  type BlockGetPayload<S extends boolean | null | undefined | BlockDefaultArgs> = $Result.GetResult<Prisma.$BlockPayload, S>

  type BlockCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<BlockFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: BlockCountAggregateInputType | true
    }

  export interface BlockDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Block'], meta: { name: 'Block' } }
    /**
     * Find zero or one Block that matches the filter.
     * @param {BlockFindUniqueArgs} args - Arguments to find a Block
     * @example
     * // Get one Block
     * const block = await prisma.block.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends BlockFindUniqueArgs>(args: SelectSubset<T, BlockFindUniqueArgs<ExtArgs>>): Prisma__BlockClient<$Result.GetResult<Prisma.$BlockPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Block that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {BlockFindUniqueOrThrowArgs} args - Arguments to find a Block
     * @example
     * // Get one Block
     * const block = await prisma.block.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends BlockFindUniqueOrThrowArgs>(args: SelectSubset<T, BlockFindUniqueOrThrowArgs<ExtArgs>>): Prisma__BlockClient<$Result.GetResult<Prisma.$BlockPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Block that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockFindFirstArgs} args - Arguments to find a Block
     * @example
     * // Get one Block
     * const block = await prisma.block.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends BlockFindFirstArgs>(args?: SelectSubset<T, BlockFindFirstArgs<ExtArgs>>): Prisma__BlockClient<$Result.GetResult<Prisma.$BlockPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Block that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockFindFirstOrThrowArgs} args - Arguments to find a Block
     * @example
     * // Get one Block
     * const block = await prisma.block.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends BlockFindFirstOrThrowArgs>(args?: SelectSubset<T, BlockFindFirstOrThrowArgs<ExtArgs>>): Prisma__BlockClient<$Result.GetResult<Prisma.$BlockPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Blocks that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Blocks
     * const blocks = await prisma.block.findMany()
     * 
     * // Get first 10 Blocks
     * const blocks = await prisma.block.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const blockWithIdOnly = await prisma.block.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends BlockFindManyArgs>(args?: SelectSubset<T, BlockFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$BlockPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Block.
     * @param {BlockCreateArgs} args - Arguments to create a Block.
     * @example
     * // Create one Block
     * const Block = await prisma.block.create({
     *   data: {
     *     // ... data to create a Block
     *   }
     * })
     * 
     */
    create<T extends BlockCreateArgs>(args: SelectSubset<T, BlockCreateArgs<ExtArgs>>): Prisma__BlockClient<$Result.GetResult<Prisma.$BlockPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Blocks.
     * @param {BlockCreateManyArgs} args - Arguments to create many Blocks.
     * @example
     * // Create many Blocks
     * const block = await prisma.block.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends BlockCreateManyArgs>(args?: SelectSubset<T, BlockCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Block.
     * @param {BlockDeleteArgs} args - Arguments to delete one Block.
     * @example
     * // Delete one Block
     * const Block = await prisma.block.delete({
     *   where: {
     *     // ... filter to delete one Block
     *   }
     * })
     * 
     */
    delete<T extends BlockDeleteArgs>(args: SelectSubset<T, BlockDeleteArgs<ExtArgs>>): Prisma__BlockClient<$Result.GetResult<Prisma.$BlockPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Block.
     * @param {BlockUpdateArgs} args - Arguments to update one Block.
     * @example
     * // Update one Block
     * const block = await prisma.block.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends BlockUpdateArgs>(args: SelectSubset<T, BlockUpdateArgs<ExtArgs>>): Prisma__BlockClient<$Result.GetResult<Prisma.$BlockPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Blocks.
     * @param {BlockDeleteManyArgs} args - Arguments to filter Blocks to delete.
     * @example
     * // Delete a few Blocks
     * const { count } = await prisma.block.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends BlockDeleteManyArgs>(args?: SelectSubset<T, BlockDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Blocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Blocks
     * const block = await prisma.block.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends BlockUpdateManyArgs>(args: SelectSubset<T, BlockUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Block.
     * @param {BlockUpsertArgs} args - Arguments to update or create a Block.
     * @example
     * // Update or create a Block
     * const block = await prisma.block.upsert({
     *   create: {
     *     // ... data to create a Block
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Block we want to update
     *   }
     * })
     */
    upsert<T extends BlockUpsertArgs>(args: SelectSubset<T, BlockUpsertArgs<ExtArgs>>): Prisma__BlockClient<$Result.GetResult<Prisma.$BlockPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Blocks.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockCountArgs} args - Arguments to filter Blocks to count.
     * @example
     * // Count the number of Blocks
     * const count = await prisma.block.count({
     *   where: {
     *     // ... the filter for the Blocks we want to count
     *   }
     * })
    **/
    count<T extends BlockCountArgs>(
      args?: Subset<T, BlockCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], BlockCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Block.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends BlockAggregateArgs>(args: Subset<T, BlockAggregateArgs>): Prisma.PrismaPromise<GetBlockAggregateType<T>>

    /**
     * Group by Block.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {BlockGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends BlockGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: BlockGroupByArgs['orderBy'] }
        : { orderBy?: BlockGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, BlockGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBlockGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Block model
   */
  readonly fields: BlockFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Block.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__BlockClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    network<T extends NetworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NetworkDefaultArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Block model
   */
  interface BlockFieldRefs {
    readonly id: FieldRef<"Block", 'Int'>
    readonly networkId: FieldRef<"Block", 'Int'>
    readonly blockNumber: FieldRef<"Block", 'BigInt'>
    readonly blockHash: FieldRef<"Block", 'String'>
    readonly parentHash: FieldRef<"Block", 'String'>
    readonly timestamp: FieldRef<"Block", 'DateTime'>
    readonly finalized: FieldRef<"Block", 'Boolean'>
    readonly gasUsed: FieldRef<"Block", 'BigInt'>
    readonly gasLimit: FieldRef<"Block", 'BigInt'>
    readonly size: FieldRef<"Block", 'Int'>
    readonly txCount: FieldRef<"Block", 'Int'>
    readonly createdAt: FieldRef<"Block", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Block findUnique
   */
  export type BlockFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
    /**
     * Filter, which Block to fetch.
     */
    where: BlockWhereUniqueInput
  }

  /**
   * Block findUniqueOrThrow
   */
  export type BlockFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
    /**
     * Filter, which Block to fetch.
     */
    where: BlockWhereUniqueInput
  }

  /**
   * Block findFirst
   */
  export type BlockFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
    /**
     * Filter, which Block to fetch.
     */
    where?: BlockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Blocks to fetch.
     */
    orderBy?: BlockOrderByWithRelationInput | BlockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Blocks.
     */
    cursor?: BlockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Blocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Blocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Blocks.
     */
    distinct?: BlockScalarFieldEnum | BlockScalarFieldEnum[]
  }

  /**
   * Block findFirstOrThrow
   */
  export type BlockFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
    /**
     * Filter, which Block to fetch.
     */
    where?: BlockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Blocks to fetch.
     */
    orderBy?: BlockOrderByWithRelationInput | BlockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Blocks.
     */
    cursor?: BlockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Blocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Blocks.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Blocks.
     */
    distinct?: BlockScalarFieldEnum | BlockScalarFieldEnum[]
  }

  /**
   * Block findMany
   */
  export type BlockFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
    /**
     * Filter, which Blocks to fetch.
     */
    where?: BlockWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Blocks to fetch.
     */
    orderBy?: BlockOrderByWithRelationInput | BlockOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Blocks.
     */
    cursor?: BlockWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Blocks from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Blocks.
     */
    skip?: number
    distinct?: BlockScalarFieldEnum | BlockScalarFieldEnum[]
  }

  /**
   * Block create
   */
  export type BlockCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
    /**
     * The data needed to create a Block.
     */
    data: XOR<BlockCreateInput, BlockUncheckedCreateInput>
  }

  /**
   * Block createMany
   */
  export type BlockCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Blocks.
     */
    data: BlockCreateManyInput | BlockCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Block update
   */
  export type BlockUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
    /**
     * The data needed to update a Block.
     */
    data: XOR<BlockUpdateInput, BlockUncheckedUpdateInput>
    /**
     * Choose, which Block to update.
     */
    where: BlockWhereUniqueInput
  }

  /**
   * Block updateMany
   */
  export type BlockUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Blocks.
     */
    data: XOR<BlockUpdateManyMutationInput, BlockUncheckedUpdateManyInput>
    /**
     * Filter which Blocks to update
     */
    where?: BlockWhereInput
    /**
     * Limit how many Blocks to update.
     */
    limit?: number
  }

  /**
   * Block upsert
   */
  export type BlockUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
    /**
     * The filter to search for the Block to update in case it exists.
     */
    where: BlockWhereUniqueInput
    /**
     * In case the Block found by the `where` argument doesn't exist, create a new Block with this data.
     */
    create: XOR<BlockCreateInput, BlockUncheckedCreateInput>
    /**
     * In case the Block was found with the provided `where` argument, update it with this data.
     */
    update: XOR<BlockUpdateInput, BlockUncheckedUpdateInput>
  }

  /**
   * Block delete
   */
  export type BlockDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
    /**
     * Filter which Block to delete.
     */
    where: BlockWhereUniqueInput
  }

  /**
   * Block deleteMany
   */
  export type BlockDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Blocks to delete
     */
    where?: BlockWhereInput
    /**
     * Limit how many Blocks to delete.
     */
    limit?: number
  }

  /**
   * Block without action
   */
  export type BlockDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Block
     */
    select?: BlockSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Block
     */
    omit?: BlockOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: BlockInclude<ExtArgs> | null
  }


  /**
   * Model Event
   */

  export type AggregateEvent = {
    _count: EventCountAggregateOutputType | null
    _avg: EventAvgAggregateOutputType | null
    _sum: EventSumAggregateOutputType | null
    _min: EventMinAggregateOutputType | null
    _max: EventMaxAggregateOutputType | null
  }

  export type EventAvgAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: number | null
    logIndex: number | null
  }

  export type EventSumAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: bigint | null
    logIndex: number | null
  }

  export type EventMinAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: bigint | null
    txHash: string | null
    logIndex: number | null
    contractAddress: string | null
    eventName: string | null
    eventSignature: string | null
    removed: boolean | null
    timestamp: Date | null
    createdAt: Date | null
  }

  export type EventMaxAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: bigint | null
    txHash: string | null
    logIndex: number | null
    contractAddress: string | null
    eventName: string | null
    eventSignature: string | null
    removed: boolean | null
    timestamp: Date | null
    createdAt: Date | null
  }

  export type EventCountAggregateOutputType = {
    id: number
    networkId: number
    blockNumber: number
    txHash: number
    logIndex: number
    contractAddress: number
    eventName: number
    eventSignature: number
    args: number
    removed: number
    timestamp: number
    createdAt: number
    _all: number
  }


  export type EventAvgAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    logIndex?: true
  }

  export type EventSumAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    logIndex?: true
  }

  export type EventMinAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    txHash?: true
    logIndex?: true
    contractAddress?: true
    eventName?: true
    eventSignature?: true
    removed?: true
    timestamp?: true
    createdAt?: true
  }

  export type EventMaxAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    txHash?: true
    logIndex?: true
    contractAddress?: true
    eventName?: true
    eventSignature?: true
    removed?: true
    timestamp?: true
    createdAt?: true
  }

  export type EventCountAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    txHash?: true
    logIndex?: true
    contractAddress?: true
    eventName?: true
    eventSignature?: true
    args?: true
    removed?: true
    timestamp?: true
    createdAt?: true
    _all?: true
  }

  export type EventAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Event to aggregate.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Events
    **/
    _count?: true | EventCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EventAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EventSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EventMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EventMaxAggregateInputType
  }

  export type GetEventAggregateType<T extends EventAggregateArgs> = {
        [P in keyof T & keyof AggregateEvent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEvent[P]>
      : GetScalarType<T[P], AggregateEvent[P]>
  }




  export type EventGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: EventWhereInput
    orderBy?: EventOrderByWithAggregationInput | EventOrderByWithAggregationInput[]
    by: EventScalarFieldEnum[] | EventScalarFieldEnum
    having?: EventScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EventCountAggregateInputType | true
    _avg?: EventAvgAggregateInputType
    _sum?: EventSumAggregateInputType
    _min?: EventMinAggregateInputType
    _max?: EventMaxAggregateInputType
  }

  export type EventGroupByOutputType = {
    id: number
    networkId: number
    blockNumber: bigint
    txHash: string
    logIndex: number
    contractAddress: string
    eventName: string
    eventSignature: string
    args: JsonValue | null
    removed: boolean
    timestamp: Date
    createdAt: Date
    _count: EventCountAggregateOutputType | null
    _avg: EventAvgAggregateOutputType | null
    _sum: EventSumAggregateOutputType | null
    _min: EventMinAggregateOutputType | null
    _max: EventMaxAggregateOutputType | null
  }

  type GetEventGroupByPayload<T extends EventGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EventGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EventGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EventGroupByOutputType[P]>
            : GetScalarType<T[P], EventGroupByOutputType[P]>
        }
      >
    >


  export type EventSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    networkId?: boolean
    blockNumber?: boolean
    txHash?: boolean
    logIndex?: boolean
    contractAddress?: boolean
    eventName?: boolean
    eventSignature?: boolean
    args?: boolean
    removed?: boolean
    timestamp?: boolean
    createdAt?: boolean
    network?: boolean | NetworkDefaultArgs<ExtArgs>
    contract?: boolean | ContractDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["event"]>



  export type EventSelectScalar = {
    id?: boolean
    networkId?: boolean
    blockNumber?: boolean
    txHash?: boolean
    logIndex?: boolean
    contractAddress?: boolean
    eventName?: boolean
    eventSignature?: boolean
    args?: boolean
    removed?: boolean
    timestamp?: boolean
    createdAt?: boolean
  }

  export type EventOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "networkId" | "blockNumber" | "txHash" | "logIndex" | "contractAddress" | "eventName" | "eventSignature" | "args" | "removed" | "timestamp" | "createdAt", ExtArgs["result"]["event"]>
  export type EventInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    network?: boolean | NetworkDefaultArgs<ExtArgs>
    contract?: boolean | ContractDefaultArgs<ExtArgs>
  }

  export type $EventPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Event"
    objects: {
      network: Prisma.$NetworkPayload<ExtArgs>
      contract: Prisma.$ContractPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      networkId: number
      blockNumber: bigint
      txHash: string
      logIndex: number
      contractAddress: string
      eventName: string
      eventSignature: string
      args: Prisma.JsonValue | null
      removed: boolean
      timestamp: Date
      createdAt: Date
    }, ExtArgs["result"]["event"]>
    composites: {}
  }

  type EventGetPayload<S extends boolean | null | undefined | EventDefaultArgs> = $Result.GetResult<Prisma.$EventPayload, S>

  type EventCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<EventFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EventCountAggregateInputType | true
    }

  export interface EventDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Event'], meta: { name: 'Event' } }
    /**
     * Find zero or one Event that matches the filter.
     * @param {EventFindUniqueArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends EventFindUniqueArgs>(args: SelectSubset<T, EventFindUniqueArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Event that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {EventFindUniqueOrThrowArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends EventFindUniqueOrThrowArgs>(args: SelectSubset<T, EventFindUniqueOrThrowArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Event that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindFirstArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends EventFindFirstArgs>(args?: SelectSubset<T, EventFindFirstArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Event that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindFirstOrThrowArgs} args - Arguments to find a Event
     * @example
     * // Get one Event
     * const event = await prisma.event.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends EventFindFirstOrThrowArgs>(args?: SelectSubset<T, EventFindFirstOrThrowArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Events that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Events
     * const events = await prisma.event.findMany()
     * 
     * // Get first 10 Events
     * const events = await prisma.event.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const eventWithIdOnly = await prisma.event.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends EventFindManyArgs>(args?: SelectSubset<T, EventFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Event.
     * @param {EventCreateArgs} args - Arguments to create a Event.
     * @example
     * // Create one Event
     * const Event = await prisma.event.create({
     *   data: {
     *     // ... data to create a Event
     *   }
     * })
     * 
     */
    create<T extends EventCreateArgs>(args: SelectSubset<T, EventCreateArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Events.
     * @param {EventCreateManyArgs} args - Arguments to create many Events.
     * @example
     * // Create many Events
     * const event = await prisma.event.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends EventCreateManyArgs>(args?: SelectSubset<T, EventCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Event.
     * @param {EventDeleteArgs} args - Arguments to delete one Event.
     * @example
     * // Delete one Event
     * const Event = await prisma.event.delete({
     *   where: {
     *     // ... filter to delete one Event
     *   }
     * })
     * 
     */
    delete<T extends EventDeleteArgs>(args: SelectSubset<T, EventDeleteArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Event.
     * @param {EventUpdateArgs} args - Arguments to update one Event.
     * @example
     * // Update one Event
     * const event = await prisma.event.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends EventUpdateArgs>(args: SelectSubset<T, EventUpdateArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Events.
     * @param {EventDeleteManyArgs} args - Arguments to filter Events to delete.
     * @example
     * // Delete a few Events
     * const { count } = await prisma.event.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends EventDeleteManyArgs>(args?: SelectSubset<T, EventDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Events.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Events
     * const event = await prisma.event.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends EventUpdateManyArgs>(args: SelectSubset<T, EventUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Event.
     * @param {EventUpsertArgs} args - Arguments to update or create a Event.
     * @example
     * // Update or create a Event
     * const event = await prisma.event.upsert({
     *   create: {
     *     // ... data to create a Event
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Event we want to update
     *   }
     * })
     */
    upsert<T extends EventUpsertArgs>(args: SelectSubset<T, EventUpsertArgs<ExtArgs>>): Prisma__EventClient<$Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Events.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventCountArgs} args - Arguments to filter Events to count.
     * @example
     * // Count the number of Events
     * const count = await prisma.event.count({
     *   where: {
     *     // ... the filter for the Events we want to count
     *   }
     * })
    **/
    count<T extends EventCountArgs>(
      args?: Subset<T, EventCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EventCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Event.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EventAggregateArgs>(args: Subset<T, EventAggregateArgs>): Prisma.PrismaPromise<GetEventAggregateType<T>>

    /**
     * Group by Event.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EventGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends EventGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: EventGroupByArgs['orderBy'] }
        : { orderBy?: EventGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, EventGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Event model
   */
  readonly fields: EventFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Event.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__EventClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    network<T extends NetworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NetworkDefaultArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    contract<T extends ContractDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ContractDefaultArgs<ExtArgs>>): Prisma__ContractClient<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Event model
   */
  interface EventFieldRefs {
    readonly id: FieldRef<"Event", 'Int'>
    readonly networkId: FieldRef<"Event", 'Int'>
    readonly blockNumber: FieldRef<"Event", 'BigInt'>
    readonly txHash: FieldRef<"Event", 'String'>
    readonly logIndex: FieldRef<"Event", 'Int'>
    readonly contractAddress: FieldRef<"Event", 'String'>
    readonly eventName: FieldRef<"Event", 'String'>
    readonly eventSignature: FieldRef<"Event", 'String'>
    readonly args: FieldRef<"Event", 'Json'>
    readonly removed: FieldRef<"Event", 'Boolean'>
    readonly timestamp: FieldRef<"Event", 'DateTime'>
    readonly createdAt: FieldRef<"Event", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Event findUnique
   */
  export type EventFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event findUniqueOrThrow
   */
  export type EventFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event findFirst
   */
  export type EventFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Events.
     */
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event findFirstOrThrow
   */
  export type EventFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Event to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Events.
     */
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event findMany
   */
  export type EventFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter, which Events to fetch.
     */
    where?: EventWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Events to fetch.
     */
    orderBy?: EventOrderByWithRelationInput | EventOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Events.
     */
    cursor?: EventWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Events from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Events.
     */
    skip?: number
    distinct?: EventScalarFieldEnum | EventScalarFieldEnum[]
  }

  /**
   * Event create
   */
  export type EventCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The data needed to create a Event.
     */
    data: XOR<EventCreateInput, EventUncheckedCreateInput>
  }

  /**
   * Event createMany
   */
  export type EventCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Events.
     */
    data: EventCreateManyInput | EventCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Event update
   */
  export type EventUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The data needed to update a Event.
     */
    data: XOR<EventUpdateInput, EventUncheckedUpdateInput>
    /**
     * Choose, which Event to update.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event updateMany
   */
  export type EventUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Events.
     */
    data: XOR<EventUpdateManyMutationInput, EventUncheckedUpdateManyInput>
    /**
     * Filter which Events to update
     */
    where?: EventWhereInput
    /**
     * Limit how many Events to update.
     */
    limit?: number
  }

  /**
   * Event upsert
   */
  export type EventUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * The filter to search for the Event to update in case it exists.
     */
    where: EventWhereUniqueInput
    /**
     * In case the Event found by the `where` argument doesn't exist, create a new Event with this data.
     */
    create: XOR<EventCreateInput, EventUncheckedCreateInput>
    /**
     * In case the Event was found with the provided `where` argument, update it with this data.
     */
    update: XOR<EventUpdateInput, EventUncheckedUpdateInput>
  }

  /**
   * Event delete
   */
  export type EventDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
    /**
     * Filter which Event to delete.
     */
    where: EventWhereUniqueInput
  }

  /**
   * Event deleteMany
   */
  export type EventDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Events to delete
     */
    where?: EventWhereInput
    /**
     * Limit how many Events to delete.
     */
    limit?: number
  }

  /**
   * Event without action
   */
  export type EventDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Event
     */
    select?: EventSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Event
     */
    omit?: EventOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: EventInclude<ExtArgs> | null
  }


  /**
   * Model FunctionCall
   */

  export type AggregateFunctionCall = {
    _count: FunctionCallCountAggregateOutputType | null
    _avg: FunctionCallAvgAggregateOutputType | null
    _sum: FunctionCallSumAggregateOutputType | null
    _min: FunctionCallMinAggregateOutputType | null
    _max: FunctionCallMaxAggregateOutputType | null
  }

  export type FunctionCallAvgAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: number | null
    gasUsed: number | null
  }

  export type FunctionCallSumAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: bigint | null
    gasUsed: bigint | null
  }

  export type FunctionCallMinAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: bigint | null
    txHash: string | null
    contractAddress: string | null
    methodName: string | null
    methodSignature: string | null
    from: string | null
    value: string | null
    status: boolean | null
    gasUsed: bigint | null
    timestamp: Date | null
    createdAt: Date | null
  }

  export type FunctionCallMaxAggregateOutputType = {
    id: number | null
    networkId: number | null
    blockNumber: bigint | null
    txHash: string | null
    contractAddress: string | null
    methodName: string | null
    methodSignature: string | null
    from: string | null
    value: string | null
    status: boolean | null
    gasUsed: bigint | null
    timestamp: Date | null
    createdAt: Date | null
  }

  export type FunctionCallCountAggregateOutputType = {
    id: number
    networkId: number
    blockNumber: number
    txHash: number
    contractAddress: number
    methodName: number
    methodSignature: number
    args: number
    from: number
    value: number
    status: number
    gasUsed: number
    timestamp: number
    createdAt: number
    _all: number
  }


  export type FunctionCallAvgAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    gasUsed?: true
  }

  export type FunctionCallSumAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    gasUsed?: true
  }

  export type FunctionCallMinAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    txHash?: true
    contractAddress?: true
    methodName?: true
    methodSignature?: true
    from?: true
    value?: true
    status?: true
    gasUsed?: true
    timestamp?: true
    createdAt?: true
  }

  export type FunctionCallMaxAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    txHash?: true
    contractAddress?: true
    methodName?: true
    methodSignature?: true
    from?: true
    value?: true
    status?: true
    gasUsed?: true
    timestamp?: true
    createdAt?: true
  }

  export type FunctionCallCountAggregateInputType = {
    id?: true
    networkId?: true
    blockNumber?: true
    txHash?: true
    contractAddress?: true
    methodName?: true
    methodSignature?: true
    args?: true
    from?: true
    value?: true
    status?: true
    gasUsed?: true
    timestamp?: true
    createdAt?: true
    _all?: true
  }

  export type FunctionCallAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FunctionCall to aggregate.
     */
    where?: FunctionCallWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FunctionCalls to fetch.
     */
    orderBy?: FunctionCallOrderByWithRelationInput | FunctionCallOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: FunctionCallWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FunctionCalls from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FunctionCalls.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned FunctionCalls
    **/
    _count?: true | FunctionCallCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: FunctionCallAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: FunctionCallSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: FunctionCallMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: FunctionCallMaxAggregateInputType
  }

  export type GetFunctionCallAggregateType<T extends FunctionCallAggregateArgs> = {
        [P in keyof T & keyof AggregateFunctionCall]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateFunctionCall[P]>
      : GetScalarType<T[P], AggregateFunctionCall[P]>
  }




  export type FunctionCallGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: FunctionCallWhereInput
    orderBy?: FunctionCallOrderByWithAggregationInput | FunctionCallOrderByWithAggregationInput[]
    by: FunctionCallScalarFieldEnum[] | FunctionCallScalarFieldEnum
    having?: FunctionCallScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: FunctionCallCountAggregateInputType | true
    _avg?: FunctionCallAvgAggregateInputType
    _sum?: FunctionCallSumAggregateInputType
    _min?: FunctionCallMinAggregateInputType
    _max?: FunctionCallMaxAggregateInputType
  }

  export type FunctionCallGroupByOutputType = {
    id: number
    networkId: number
    blockNumber: bigint
    txHash: string
    contractAddress: string
    methodName: string
    methodSignature: string
    args: JsonValue | null
    from: string
    value: string
    status: boolean
    gasUsed: bigint
    timestamp: Date
    createdAt: Date
    _count: FunctionCallCountAggregateOutputType | null
    _avg: FunctionCallAvgAggregateOutputType | null
    _sum: FunctionCallSumAggregateOutputType | null
    _min: FunctionCallMinAggregateOutputType | null
    _max: FunctionCallMaxAggregateOutputType | null
  }

  type GetFunctionCallGroupByPayload<T extends FunctionCallGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<FunctionCallGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof FunctionCallGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], FunctionCallGroupByOutputType[P]>
            : GetScalarType<T[P], FunctionCallGroupByOutputType[P]>
        }
      >
    >


  export type FunctionCallSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    networkId?: boolean
    blockNumber?: boolean
    txHash?: boolean
    contractAddress?: boolean
    methodName?: boolean
    methodSignature?: boolean
    args?: boolean
    from?: boolean
    value?: boolean
    status?: boolean
    gasUsed?: boolean
    timestamp?: boolean
    createdAt?: boolean
    network?: boolean | NetworkDefaultArgs<ExtArgs>
    contract?: boolean | ContractDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["functionCall"]>



  export type FunctionCallSelectScalar = {
    id?: boolean
    networkId?: boolean
    blockNumber?: boolean
    txHash?: boolean
    contractAddress?: boolean
    methodName?: boolean
    methodSignature?: boolean
    args?: boolean
    from?: boolean
    value?: boolean
    status?: boolean
    gasUsed?: boolean
    timestamp?: boolean
    createdAt?: boolean
  }

  export type FunctionCallOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "networkId" | "blockNumber" | "txHash" | "contractAddress" | "methodName" | "methodSignature" | "args" | "from" | "value" | "status" | "gasUsed" | "timestamp" | "createdAt", ExtArgs["result"]["functionCall"]>
  export type FunctionCallInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    network?: boolean | NetworkDefaultArgs<ExtArgs>
    contract?: boolean | ContractDefaultArgs<ExtArgs>
  }

  export type $FunctionCallPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "FunctionCall"
    objects: {
      network: Prisma.$NetworkPayload<ExtArgs>
      contract: Prisma.$ContractPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      networkId: number
      blockNumber: bigint
      txHash: string
      contractAddress: string
      methodName: string
      methodSignature: string
      args: Prisma.JsonValue | null
      from: string
      value: string
      status: boolean
      gasUsed: bigint
      timestamp: Date
      createdAt: Date
    }, ExtArgs["result"]["functionCall"]>
    composites: {}
  }

  type FunctionCallGetPayload<S extends boolean | null | undefined | FunctionCallDefaultArgs> = $Result.GetResult<Prisma.$FunctionCallPayload, S>

  type FunctionCallCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<FunctionCallFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: FunctionCallCountAggregateInputType | true
    }

  export interface FunctionCallDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['FunctionCall'], meta: { name: 'FunctionCall' } }
    /**
     * Find zero or one FunctionCall that matches the filter.
     * @param {FunctionCallFindUniqueArgs} args - Arguments to find a FunctionCall
     * @example
     * // Get one FunctionCall
     * const functionCall = await prisma.functionCall.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends FunctionCallFindUniqueArgs>(args: SelectSubset<T, FunctionCallFindUniqueArgs<ExtArgs>>): Prisma__FunctionCallClient<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one FunctionCall that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {FunctionCallFindUniqueOrThrowArgs} args - Arguments to find a FunctionCall
     * @example
     * // Get one FunctionCall
     * const functionCall = await prisma.functionCall.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends FunctionCallFindUniqueOrThrowArgs>(args: SelectSubset<T, FunctionCallFindUniqueOrThrowArgs<ExtArgs>>): Prisma__FunctionCallClient<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FunctionCall that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionCallFindFirstArgs} args - Arguments to find a FunctionCall
     * @example
     * // Get one FunctionCall
     * const functionCall = await prisma.functionCall.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends FunctionCallFindFirstArgs>(args?: SelectSubset<T, FunctionCallFindFirstArgs<ExtArgs>>): Prisma__FunctionCallClient<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first FunctionCall that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionCallFindFirstOrThrowArgs} args - Arguments to find a FunctionCall
     * @example
     * // Get one FunctionCall
     * const functionCall = await prisma.functionCall.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends FunctionCallFindFirstOrThrowArgs>(args?: SelectSubset<T, FunctionCallFindFirstOrThrowArgs<ExtArgs>>): Prisma__FunctionCallClient<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more FunctionCalls that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionCallFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all FunctionCalls
     * const functionCalls = await prisma.functionCall.findMany()
     * 
     * // Get first 10 FunctionCalls
     * const functionCalls = await prisma.functionCall.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const functionCallWithIdOnly = await prisma.functionCall.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends FunctionCallFindManyArgs>(args?: SelectSubset<T, FunctionCallFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a FunctionCall.
     * @param {FunctionCallCreateArgs} args - Arguments to create a FunctionCall.
     * @example
     * // Create one FunctionCall
     * const FunctionCall = await prisma.functionCall.create({
     *   data: {
     *     // ... data to create a FunctionCall
     *   }
     * })
     * 
     */
    create<T extends FunctionCallCreateArgs>(args: SelectSubset<T, FunctionCallCreateArgs<ExtArgs>>): Prisma__FunctionCallClient<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many FunctionCalls.
     * @param {FunctionCallCreateManyArgs} args - Arguments to create many FunctionCalls.
     * @example
     * // Create many FunctionCalls
     * const functionCall = await prisma.functionCall.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends FunctionCallCreateManyArgs>(args?: SelectSubset<T, FunctionCallCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a FunctionCall.
     * @param {FunctionCallDeleteArgs} args - Arguments to delete one FunctionCall.
     * @example
     * // Delete one FunctionCall
     * const FunctionCall = await prisma.functionCall.delete({
     *   where: {
     *     // ... filter to delete one FunctionCall
     *   }
     * })
     * 
     */
    delete<T extends FunctionCallDeleteArgs>(args: SelectSubset<T, FunctionCallDeleteArgs<ExtArgs>>): Prisma__FunctionCallClient<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one FunctionCall.
     * @param {FunctionCallUpdateArgs} args - Arguments to update one FunctionCall.
     * @example
     * // Update one FunctionCall
     * const functionCall = await prisma.functionCall.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends FunctionCallUpdateArgs>(args: SelectSubset<T, FunctionCallUpdateArgs<ExtArgs>>): Prisma__FunctionCallClient<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more FunctionCalls.
     * @param {FunctionCallDeleteManyArgs} args - Arguments to filter FunctionCalls to delete.
     * @example
     * // Delete a few FunctionCalls
     * const { count } = await prisma.functionCall.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends FunctionCallDeleteManyArgs>(args?: SelectSubset<T, FunctionCallDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more FunctionCalls.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionCallUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many FunctionCalls
     * const functionCall = await prisma.functionCall.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends FunctionCallUpdateManyArgs>(args: SelectSubset<T, FunctionCallUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one FunctionCall.
     * @param {FunctionCallUpsertArgs} args - Arguments to update or create a FunctionCall.
     * @example
     * // Update or create a FunctionCall
     * const functionCall = await prisma.functionCall.upsert({
     *   create: {
     *     // ... data to create a FunctionCall
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the FunctionCall we want to update
     *   }
     * })
     */
    upsert<T extends FunctionCallUpsertArgs>(args: SelectSubset<T, FunctionCallUpsertArgs<ExtArgs>>): Prisma__FunctionCallClient<$Result.GetResult<Prisma.$FunctionCallPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of FunctionCalls.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionCallCountArgs} args - Arguments to filter FunctionCalls to count.
     * @example
     * // Count the number of FunctionCalls
     * const count = await prisma.functionCall.count({
     *   where: {
     *     // ... the filter for the FunctionCalls we want to count
     *   }
     * })
    **/
    count<T extends FunctionCallCountArgs>(
      args?: Subset<T, FunctionCallCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], FunctionCallCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a FunctionCall.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionCallAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends FunctionCallAggregateArgs>(args: Subset<T, FunctionCallAggregateArgs>): Prisma.PrismaPromise<GetFunctionCallAggregateType<T>>

    /**
     * Group by FunctionCall.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {FunctionCallGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends FunctionCallGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: FunctionCallGroupByArgs['orderBy'] }
        : { orderBy?: FunctionCallGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, FunctionCallGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFunctionCallGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the FunctionCall model
   */
  readonly fields: FunctionCallFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for FunctionCall.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__FunctionCallClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    network<T extends NetworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NetworkDefaultArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    contract<T extends ContractDefaultArgs<ExtArgs> = {}>(args?: Subset<T, ContractDefaultArgs<ExtArgs>>): Prisma__ContractClient<$Result.GetResult<Prisma.$ContractPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the FunctionCall model
   */
  interface FunctionCallFieldRefs {
    readonly id: FieldRef<"FunctionCall", 'Int'>
    readonly networkId: FieldRef<"FunctionCall", 'Int'>
    readonly blockNumber: FieldRef<"FunctionCall", 'BigInt'>
    readonly txHash: FieldRef<"FunctionCall", 'String'>
    readonly contractAddress: FieldRef<"FunctionCall", 'String'>
    readonly methodName: FieldRef<"FunctionCall", 'String'>
    readonly methodSignature: FieldRef<"FunctionCall", 'String'>
    readonly args: FieldRef<"FunctionCall", 'Json'>
    readonly from: FieldRef<"FunctionCall", 'String'>
    readonly value: FieldRef<"FunctionCall", 'String'>
    readonly status: FieldRef<"FunctionCall", 'Boolean'>
    readonly gasUsed: FieldRef<"FunctionCall", 'BigInt'>
    readonly timestamp: FieldRef<"FunctionCall", 'DateTime'>
    readonly createdAt: FieldRef<"FunctionCall", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * FunctionCall findUnique
   */
  export type FunctionCallFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    /**
     * Filter, which FunctionCall to fetch.
     */
    where: FunctionCallWhereUniqueInput
  }

  /**
   * FunctionCall findUniqueOrThrow
   */
  export type FunctionCallFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    /**
     * Filter, which FunctionCall to fetch.
     */
    where: FunctionCallWhereUniqueInput
  }

  /**
   * FunctionCall findFirst
   */
  export type FunctionCallFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    /**
     * Filter, which FunctionCall to fetch.
     */
    where?: FunctionCallWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FunctionCalls to fetch.
     */
    orderBy?: FunctionCallOrderByWithRelationInput | FunctionCallOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FunctionCalls.
     */
    cursor?: FunctionCallWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FunctionCalls from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FunctionCalls.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FunctionCalls.
     */
    distinct?: FunctionCallScalarFieldEnum | FunctionCallScalarFieldEnum[]
  }

  /**
   * FunctionCall findFirstOrThrow
   */
  export type FunctionCallFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    /**
     * Filter, which FunctionCall to fetch.
     */
    where?: FunctionCallWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FunctionCalls to fetch.
     */
    orderBy?: FunctionCallOrderByWithRelationInput | FunctionCallOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for FunctionCalls.
     */
    cursor?: FunctionCallWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FunctionCalls from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FunctionCalls.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of FunctionCalls.
     */
    distinct?: FunctionCallScalarFieldEnum | FunctionCallScalarFieldEnum[]
  }

  /**
   * FunctionCall findMany
   */
  export type FunctionCallFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    /**
     * Filter, which FunctionCalls to fetch.
     */
    where?: FunctionCallWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of FunctionCalls to fetch.
     */
    orderBy?: FunctionCallOrderByWithRelationInput | FunctionCallOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing FunctionCalls.
     */
    cursor?: FunctionCallWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` FunctionCalls from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` FunctionCalls.
     */
    skip?: number
    distinct?: FunctionCallScalarFieldEnum | FunctionCallScalarFieldEnum[]
  }

  /**
   * FunctionCall create
   */
  export type FunctionCallCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    /**
     * The data needed to create a FunctionCall.
     */
    data: XOR<FunctionCallCreateInput, FunctionCallUncheckedCreateInput>
  }

  /**
   * FunctionCall createMany
   */
  export type FunctionCallCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many FunctionCalls.
     */
    data: FunctionCallCreateManyInput | FunctionCallCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * FunctionCall update
   */
  export type FunctionCallUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    /**
     * The data needed to update a FunctionCall.
     */
    data: XOR<FunctionCallUpdateInput, FunctionCallUncheckedUpdateInput>
    /**
     * Choose, which FunctionCall to update.
     */
    where: FunctionCallWhereUniqueInput
  }

  /**
   * FunctionCall updateMany
   */
  export type FunctionCallUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update FunctionCalls.
     */
    data: XOR<FunctionCallUpdateManyMutationInput, FunctionCallUncheckedUpdateManyInput>
    /**
     * Filter which FunctionCalls to update
     */
    where?: FunctionCallWhereInput
    /**
     * Limit how many FunctionCalls to update.
     */
    limit?: number
  }

  /**
   * FunctionCall upsert
   */
  export type FunctionCallUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    /**
     * The filter to search for the FunctionCall to update in case it exists.
     */
    where: FunctionCallWhereUniqueInput
    /**
     * In case the FunctionCall found by the `where` argument doesn't exist, create a new FunctionCall with this data.
     */
    create: XOR<FunctionCallCreateInput, FunctionCallUncheckedCreateInput>
    /**
     * In case the FunctionCall was found with the provided `where` argument, update it with this data.
     */
    update: XOR<FunctionCallUpdateInput, FunctionCallUncheckedUpdateInput>
  }

  /**
   * FunctionCall delete
   */
  export type FunctionCallDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
    /**
     * Filter which FunctionCall to delete.
     */
    where: FunctionCallWhereUniqueInput
  }

  /**
   * FunctionCall deleteMany
   */
  export type FunctionCallDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which FunctionCalls to delete
     */
    where?: FunctionCallWhereInput
    /**
     * Limit how many FunctionCalls to delete.
     */
    limit?: number
  }

  /**
   * FunctionCall without action
   */
  export type FunctionCallDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the FunctionCall
     */
    select?: FunctionCallSelect<ExtArgs> | null
    /**
     * Omit specific fields from the FunctionCall
     */
    omit?: FunctionCallOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: FunctionCallInclude<ExtArgs> | null
  }


  /**
   * Model Checkpoint
   */

  export type AggregateCheckpoint = {
    _count: CheckpointCountAggregateOutputType | null
    _avg: CheckpointAvgAggregateOutputType | null
    _sum: CheckpointSumAggregateOutputType | null
    _min: CheckpointMinAggregateOutputType | null
    _max: CheckpointMaxAggregateOutputType | null
  }

  export type CheckpointAvgAggregateOutputType = {
    id: number | null
    networkId: number | null
    lastProcessedBlock: number | null
  }

  export type CheckpointSumAggregateOutputType = {
    id: number | null
    networkId: number | null
    lastProcessedBlock: bigint | null
  }

  export type CheckpointMinAggregateOutputType = {
    id: number | null
    networkId: number | null
    lastProcessedBlock: bigint | null
    updatedAt: Date | null
  }

  export type CheckpointMaxAggregateOutputType = {
    id: number | null
    networkId: number | null
    lastProcessedBlock: bigint | null
    updatedAt: Date | null
  }

  export type CheckpointCountAggregateOutputType = {
    id: number
    networkId: number
    lastProcessedBlock: number
    updatedAt: number
    _all: number
  }


  export type CheckpointAvgAggregateInputType = {
    id?: true
    networkId?: true
    lastProcessedBlock?: true
  }

  export type CheckpointSumAggregateInputType = {
    id?: true
    networkId?: true
    lastProcessedBlock?: true
  }

  export type CheckpointMinAggregateInputType = {
    id?: true
    networkId?: true
    lastProcessedBlock?: true
    updatedAt?: true
  }

  export type CheckpointMaxAggregateInputType = {
    id?: true
    networkId?: true
    lastProcessedBlock?: true
    updatedAt?: true
  }

  export type CheckpointCountAggregateInputType = {
    id?: true
    networkId?: true
    lastProcessedBlock?: true
    updatedAt?: true
    _all?: true
  }

  export type CheckpointAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Checkpoint to aggregate.
     */
    where?: CheckpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Checkpoints to fetch.
     */
    orderBy?: CheckpointOrderByWithRelationInput | CheckpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CheckpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Checkpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Checkpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Checkpoints
    **/
    _count?: true | CheckpointCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CheckpointAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CheckpointSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CheckpointMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CheckpointMaxAggregateInputType
  }

  export type GetCheckpointAggregateType<T extends CheckpointAggregateArgs> = {
        [P in keyof T & keyof AggregateCheckpoint]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCheckpoint[P]>
      : GetScalarType<T[P], AggregateCheckpoint[P]>
  }




  export type CheckpointGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CheckpointWhereInput
    orderBy?: CheckpointOrderByWithAggregationInput | CheckpointOrderByWithAggregationInput[]
    by: CheckpointScalarFieldEnum[] | CheckpointScalarFieldEnum
    having?: CheckpointScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CheckpointCountAggregateInputType | true
    _avg?: CheckpointAvgAggregateInputType
    _sum?: CheckpointSumAggregateInputType
    _min?: CheckpointMinAggregateInputType
    _max?: CheckpointMaxAggregateInputType
  }

  export type CheckpointGroupByOutputType = {
    id: number
    networkId: number
    lastProcessedBlock: bigint
    updatedAt: Date
    _count: CheckpointCountAggregateOutputType | null
    _avg: CheckpointAvgAggregateOutputType | null
    _sum: CheckpointSumAggregateOutputType | null
    _min: CheckpointMinAggregateOutputType | null
    _max: CheckpointMaxAggregateOutputType | null
  }

  type GetCheckpointGroupByPayload<T extends CheckpointGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CheckpointGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CheckpointGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CheckpointGroupByOutputType[P]>
            : GetScalarType<T[P], CheckpointGroupByOutputType[P]>
        }
      >
    >


  export type CheckpointSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    networkId?: boolean
    lastProcessedBlock?: boolean
    updatedAt?: boolean
    network?: boolean | NetworkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["checkpoint"]>



  export type CheckpointSelectScalar = {
    id?: boolean
    networkId?: boolean
    lastProcessedBlock?: boolean
    updatedAt?: boolean
  }

  export type CheckpointOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "networkId" | "lastProcessedBlock" | "updatedAt", ExtArgs["result"]["checkpoint"]>
  export type CheckpointInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    network?: boolean | NetworkDefaultArgs<ExtArgs>
  }

  export type $CheckpointPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Checkpoint"
    objects: {
      network: Prisma.$NetworkPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      networkId: number
      lastProcessedBlock: bigint
      updatedAt: Date
    }, ExtArgs["result"]["checkpoint"]>
    composites: {}
  }

  type CheckpointGetPayload<S extends boolean | null | undefined | CheckpointDefaultArgs> = $Result.GetResult<Prisma.$CheckpointPayload, S>

  type CheckpointCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<CheckpointFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: CheckpointCountAggregateInputType | true
    }

  export interface CheckpointDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Checkpoint'], meta: { name: 'Checkpoint' } }
    /**
     * Find zero or one Checkpoint that matches the filter.
     * @param {CheckpointFindUniqueArgs} args - Arguments to find a Checkpoint
     * @example
     * // Get one Checkpoint
     * const checkpoint = await prisma.checkpoint.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CheckpointFindUniqueArgs>(args: SelectSubset<T, CheckpointFindUniqueArgs<ExtArgs>>): Prisma__CheckpointClient<$Result.GetResult<Prisma.$CheckpointPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Checkpoint that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {CheckpointFindUniqueOrThrowArgs} args - Arguments to find a Checkpoint
     * @example
     * // Get one Checkpoint
     * const checkpoint = await prisma.checkpoint.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CheckpointFindUniqueOrThrowArgs>(args: SelectSubset<T, CheckpointFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CheckpointClient<$Result.GetResult<Prisma.$CheckpointPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Checkpoint that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CheckpointFindFirstArgs} args - Arguments to find a Checkpoint
     * @example
     * // Get one Checkpoint
     * const checkpoint = await prisma.checkpoint.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CheckpointFindFirstArgs>(args?: SelectSubset<T, CheckpointFindFirstArgs<ExtArgs>>): Prisma__CheckpointClient<$Result.GetResult<Prisma.$CheckpointPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Checkpoint that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CheckpointFindFirstOrThrowArgs} args - Arguments to find a Checkpoint
     * @example
     * // Get one Checkpoint
     * const checkpoint = await prisma.checkpoint.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CheckpointFindFirstOrThrowArgs>(args?: SelectSubset<T, CheckpointFindFirstOrThrowArgs<ExtArgs>>): Prisma__CheckpointClient<$Result.GetResult<Prisma.$CheckpointPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Checkpoints that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CheckpointFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Checkpoints
     * const checkpoints = await prisma.checkpoint.findMany()
     * 
     * // Get first 10 Checkpoints
     * const checkpoints = await prisma.checkpoint.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const checkpointWithIdOnly = await prisma.checkpoint.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CheckpointFindManyArgs>(args?: SelectSubset<T, CheckpointFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CheckpointPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Checkpoint.
     * @param {CheckpointCreateArgs} args - Arguments to create a Checkpoint.
     * @example
     * // Create one Checkpoint
     * const Checkpoint = await prisma.checkpoint.create({
     *   data: {
     *     // ... data to create a Checkpoint
     *   }
     * })
     * 
     */
    create<T extends CheckpointCreateArgs>(args: SelectSubset<T, CheckpointCreateArgs<ExtArgs>>): Prisma__CheckpointClient<$Result.GetResult<Prisma.$CheckpointPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Checkpoints.
     * @param {CheckpointCreateManyArgs} args - Arguments to create many Checkpoints.
     * @example
     * // Create many Checkpoints
     * const checkpoint = await prisma.checkpoint.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CheckpointCreateManyArgs>(args?: SelectSubset<T, CheckpointCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Checkpoint.
     * @param {CheckpointDeleteArgs} args - Arguments to delete one Checkpoint.
     * @example
     * // Delete one Checkpoint
     * const Checkpoint = await prisma.checkpoint.delete({
     *   where: {
     *     // ... filter to delete one Checkpoint
     *   }
     * })
     * 
     */
    delete<T extends CheckpointDeleteArgs>(args: SelectSubset<T, CheckpointDeleteArgs<ExtArgs>>): Prisma__CheckpointClient<$Result.GetResult<Prisma.$CheckpointPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Checkpoint.
     * @param {CheckpointUpdateArgs} args - Arguments to update one Checkpoint.
     * @example
     * // Update one Checkpoint
     * const checkpoint = await prisma.checkpoint.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CheckpointUpdateArgs>(args: SelectSubset<T, CheckpointUpdateArgs<ExtArgs>>): Prisma__CheckpointClient<$Result.GetResult<Prisma.$CheckpointPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Checkpoints.
     * @param {CheckpointDeleteManyArgs} args - Arguments to filter Checkpoints to delete.
     * @example
     * // Delete a few Checkpoints
     * const { count } = await prisma.checkpoint.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CheckpointDeleteManyArgs>(args?: SelectSubset<T, CheckpointDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Checkpoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CheckpointUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Checkpoints
     * const checkpoint = await prisma.checkpoint.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CheckpointUpdateManyArgs>(args: SelectSubset<T, CheckpointUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Checkpoint.
     * @param {CheckpointUpsertArgs} args - Arguments to update or create a Checkpoint.
     * @example
     * // Update or create a Checkpoint
     * const checkpoint = await prisma.checkpoint.upsert({
     *   create: {
     *     // ... data to create a Checkpoint
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Checkpoint we want to update
     *   }
     * })
     */
    upsert<T extends CheckpointUpsertArgs>(args: SelectSubset<T, CheckpointUpsertArgs<ExtArgs>>): Prisma__CheckpointClient<$Result.GetResult<Prisma.$CheckpointPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Checkpoints.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CheckpointCountArgs} args - Arguments to filter Checkpoints to count.
     * @example
     * // Count the number of Checkpoints
     * const count = await prisma.checkpoint.count({
     *   where: {
     *     // ... the filter for the Checkpoints we want to count
     *   }
     * })
    **/
    count<T extends CheckpointCountArgs>(
      args?: Subset<T, CheckpointCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CheckpointCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Checkpoint.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CheckpointAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CheckpointAggregateArgs>(args: Subset<T, CheckpointAggregateArgs>): Prisma.PrismaPromise<GetCheckpointAggregateType<T>>

    /**
     * Group by Checkpoint.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CheckpointGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CheckpointGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CheckpointGroupByArgs['orderBy'] }
        : { orderBy?: CheckpointGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CheckpointGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCheckpointGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Checkpoint model
   */
  readonly fields: CheckpointFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Checkpoint.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CheckpointClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    network<T extends NetworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NetworkDefaultArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Checkpoint model
   */
  interface CheckpointFieldRefs {
    readonly id: FieldRef<"Checkpoint", 'Int'>
    readonly networkId: FieldRef<"Checkpoint", 'Int'>
    readonly lastProcessedBlock: FieldRef<"Checkpoint", 'BigInt'>
    readonly updatedAt: FieldRef<"Checkpoint", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Checkpoint findUnique
   */
  export type CheckpointFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
    /**
     * Filter, which Checkpoint to fetch.
     */
    where: CheckpointWhereUniqueInput
  }

  /**
   * Checkpoint findUniqueOrThrow
   */
  export type CheckpointFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
    /**
     * Filter, which Checkpoint to fetch.
     */
    where: CheckpointWhereUniqueInput
  }

  /**
   * Checkpoint findFirst
   */
  export type CheckpointFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
    /**
     * Filter, which Checkpoint to fetch.
     */
    where?: CheckpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Checkpoints to fetch.
     */
    orderBy?: CheckpointOrderByWithRelationInput | CheckpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Checkpoints.
     */
    cursor?: CheckpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Checkpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Checkpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Checkpoints.
     */
    distinct?: CheckpointScalarFieldEnum | CheckpointScalarFieldEnum[]
  }

  /**
   * Checkpoint findFirstOrThrow
   */
  export type CheckpointFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
    /**
     * Filter, which Checkpoint to fetch.
     */
    where?: CheckpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Checkpoints to fetch.
     */
    orderBy?: CheckpointOrderByWithRelationInput | CheckpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Checkpoints.
     */
    cursor?: CheckpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Checkpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Checkpoints.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Checkpoints.
     */
    distinct?: CheckpointScalarFieldEnum | CheckpointScalarFieldEnum[]
  }

  /**
   * Checkpoint findMany
   */
  export type CheckpointFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
    /**
     * Filter, which Checkpoints to fetch.
     */
    where?: CheckpointWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Checkpoints to fetch.
     */
    orderBy?: CheckpointOrderByWithRelationInput | CheckpointOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Checkpoints.
     */
    cursor?: CheckpointWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Checkpoints from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Checkpoints.
     */
    skip?: number
    distinct?: CheckpointScalarFieldEnum | CheckpointScalarFieldEnum[]
  }

  /**
   * Checkpoint create
   */
  export type CheckpointCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
    /**
     * The data needed to create a Checkpoint.
     */
    data: XOR<CheckpointCreateInput, CheckpointUncheckedCreateInput>
  }

  /**
   * Checkpoint createMany
   */
  export type CheckpointCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Checkpoints.
     */
    data: CheckpointCreateManyInput | CheckpointCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Checkpoint update
   */
  export type CheckpointUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
    /**
     * The data needed to update a Checkpoint.
     */
    data: XOR<CheckpointUpdateInput, CheckpointUncheckedUpdateInput>
    /**
     * Choose, which Checkpoint to update.
     */
    where: CheckpointWhereUniqueInput
  }

  /**
   * Checkpoint updateMany
   */
  export type CheckpointUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Checkpoints.
     */
    data: XOR<CheckpointUpdateManyMutationInput, CheckpointUncheckedUpdateManyInput>
    /**
     * Filter which Checkpoints to update
     */
    where?: CheckpointWhereInput
    /**
     * Limit how many Checkpoints to update.
     */
    limit?: number
  }

  /**
   * Checkpoint upsert
   */
  export type CheckpointUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
    /**
     * The filter to search for the Checkpoint to update in case it exists.
     */
    where: CheckpointWhereUniqueInput
    /**
     * In case the Checkpoint found by the `where` argument doesn't exist, create a new Checkpoint with this data.
     */
    create: XOR<CheckpointCreateInput, CheckpointUncheckedCreateInput>
    /**
     * In case the Checkpoint was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CheckpointUpdateInput, CheckpointUncheckedUpdateInput>
  }

  /**
   * Checkpoint delete
   */
  export type CheckpointDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
    /**
     * Filter which Checkpoint to delete.
     */
    where: CheckpointWhereUniqueInput
  }

  /**
   * Checkpoint deleteMany
   */
  export type CheckpointDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Checkpoints to delete
     */
    where?: CheckpointWhereInput
    /**
     * Limit how many Checkpoints to delete.
     */
    limit?: number
  }

  /**
   * Checkpoint without action
   */
  export type CheckpointDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Checkpoint
     */
    select?: CheckpointSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Checkpoint
     */
    omit?: CheckpointOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CheckpointInclude<ExtArgs> | null
  }


  /**
   * Model Anomaly
   */

  export type AggregateAnomaly = {
    _count: AnomalyCountAggregateOutputType | null
    _avg: AnomalyAvgAggregateOutputType | null
    _sum: AnomalySumAggregateOutputType | null
    _min: AnomalyMinAggregateOutputType | null
    _max: AnomalyMaxAggregateOutputType | null
  }

  export type AnomalyAvgAggregateOutputType = {
    id: number | null
    networkId: number | null
  }

  export type AnomalySumAggregateOutputType = {
    id: number | null
    networkId: number | null
  }

  export type AnomalyMinAggregateOutputType = {
    id: number | null
    networkId: number | null
    type: string | null
    key: string | null
    createdAt: Date | null
  }

  export type AnomalyMaxAggregateOutputType = {
    id: number | null
    networkId: number | null
    type: string | null
    key: string | null
    createdAt: Date | null
  }

  export type AnomalyCountAggregateOutputType = {
    id: number
    networkId: number
    type: number
    key: number
    details: number
    createdAt: number
    _all: number
  }


  export type AnomalyAvgAggregateInputType = {
    id?: true
    networkId?: true
  }

  export type AnomalySumAggregateInputType = {
    id?: true
    networkId?: true
  }

  export type AnomalyMinAggregateInputType = {
    id?: true
    networkId?: true
    type?: true
    key?: true
    createdAt?: true
  }

  export type AnomalyMaxAggregateInputType = {
    id?: true
    networkId?: true
    type?: true
    key?: true
    createdAt?: true
  }

  export type AnomalyCountAggregateInputType = {
    id?: true
    networkId?: true
    type?: true
    key?: true
    details?: true
    createdAt?: true
    _all?: true
  }

  export type AnomalyAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Anomaly to aggregate.
     */
    where?: AnomalyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Anomalies to fetch.
     */
    orderBy?: AnomalyOrderByWithRelationInput | AnomalyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnomalyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Anomalies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Anomalies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Anomalies
    **/
    _count?: true | AnomalyCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnomalyAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnomalySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnomalyMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnomalyMaxAggregateInputType
  }

  export type GetAnomalyAggregateType<T extends AnomalyAggregateArgs> = {
        [P in keyof T & keyof AggregateAnomaly]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnomaly[P]>
      : GetScalarType<T[P], AggregateAnomaly[P]>
  }




  export type AnomalyGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnomalyWhereInput
    orderBy?: AnomalyOrderByWithAggregationInput | AnomalyOrderByWithAggregationInput[]
    by: AnomalyScalarFieldEnum[] | AnomalyScalarFieldEnum
    having?: AnomalyScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnomalyCountAggregateInputType | true
    _avg?: AnomalyAvgAggregateInputType
    _sum?: AnomalySumAggregateInputType
    _min?: AnomalyMinAggregateInputType
    _max?: AnomalyMaxAggregateInputType
  }

  export type AnomalyGroupByOutputType = {
    id: number
    networkId: number
    type: string
    key: string
    details: JsonValue | null
    createdAt: Date
    _count: AnomalyCountAggregateOutputType | null
    _avg: AnomalyAvgAggregateOutputType | null
    _sum: AnomalySumAggregateOutputType | null
    _min: AnomalyMinAggregateOutputType | null
    _max: AnomalyMaxAggregateOutputType | null
  }

  type GetAnomalyGroupByPayload<T extends AnomalyGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnomalyGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnomalyGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnomalyGroupByOutputType[P]>
            : GetScalarType<T[P], AnomalyGroupByOutputType[P]>
        }
      >
    >


  export type AnomalySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    networkId?: boolean
    type?: boolean
    key?: boolean
    details?: boolean
    createdAt?: boolean
    network?: boolean | NetworkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["anomaly"]>



  export type AnomalySelectScalar = {
    id?: boolean
    networkId?: boolean
    type?: boolean
    key?: boolean
    details?: boolean
    createdAt?: boolean
  }

  export type AnomalyOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "networkId" | "type" | "key" | "details" | "createdAt", ExtArgs["result"]["anomaly"]>
  export type AnomalyInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    network?: boolean | NetworkDefaultArgs<ExtArgs>
  }

  export type $AnomalyPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Anomaly"
    objects: {
      network: Prisma.$NetworkPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      networkId: number
      type: string
      key: string
      details: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["anomaly"]>
    composites: {}
  }

  type AnomalyGetPayload<S extends boolean | null | undefined | AnomalyDefaultArgs> = $Result.GetResult<Prisma.$AnomalyPayload, S>

  type AnomalyCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnomalyFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnomalyCountAggregateInputType | true
    }

  export interface AnomalyDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Anomaly'], meta: { name: 'Anomaly' } }
    /**
     * Find zero or one Anomaly that matches the filter.
     * @param {AnomalyFindUniqueArgs} args - Arguments to find a Anomaly
     * @example
     * // Get one Anomaly
     * const anomaly = await prisma.anomaly.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnomalyFindUniqueArgs>(args: SelectSubset<T, AnomalyFindUniqueArgs<ExtArgs>>): Prisma__AnomalyClient<$Result.GetResult<Prisma.$AnomalyPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Anomaly that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnomalyFindUniqueOrThrowArgs} args - Arguments to find a Anomaly
     * @example
     * // Get one Anomaly
     * const anomaly = await prisma.anomaly.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnomalyFindUniqueOrThrowArgs>(args: SelectSubset<T, AnomalyFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnomalyClient<$Result.GetResult<Prisma.$AnomalyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Anomaly that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnomalyFindFirstArgs} args - Arguments to find a Anomaly
     * @example
     * // Get one Anomaly
     * const anomaly = await prisma.anomaly.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnomalyFindFirstArgs>(args?: SelectSubset<T, AnomalyFindFirstArgs<ExtArgs>>): Prisma__AnomalyClient<$Result.GetResult<Prisma.$AnomalyPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Anomaly that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnomalyFindFirstOrThrowArgs} args - Arguments to find a Anomaly
     * @example
     * // Get one Anomaly
     * const anomaly = await prisma.anomaly.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnomalyFindFirstOrThrowArgs>(args?: SelectSubset<T, AnomalyFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnomalyClient<$Result.GetResult<Prisma.$AnomalyPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Anomalies that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnomalyFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Anomalies
     * const anomalies = await prisma.anomaly.findMany()
     * 
     * // Get first 10 Anomalies
     * const anomalies = await prisma.anomaly.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const anomalyWithIdOnly = await prisma.anomaly.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnomalyFindManyArgs>(args?: SelectSubset<T, AnomalyFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnomalyPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Anomaly.
     * @param {AnomalyCreateArgs} args - Arguments to create a Anomaly.
     * @example
     * // Create one Anomaly
     * const Anomaly = await prisma.anomaly.create({
     *   data: {
     *     // ... data to create a Anomaly
     *   }
     * })
     * 
     */
    create<T extends AnomalyCreateArgs>(args: SelectSubset<T, AnomalyCreateArgs<ExtArgs>>): Prisma__AnomalyClient<$Result.GetResult<Prisma.$AnomalyPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Anomalies.
     * @param {AnomalyCreateManyArgs} args - Arguments to create many Anomalies.
     * @example
     * // Create many Anomalies
     * const anomaly = await prisma.anomaly.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnomalyCreateManyArgs>(args?: SelectSubset<T, AnomalyCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a Anomaly.
     * @param {AnomalyDeleteArgs} args - Arguments to delete one Anomaly.
     * @example
     * // Delete one Anomaly
     * const Anomaly = await prisma.anomaly.delete({
     *   where: {
     *     // ... filter to delete one Anomaly
     *   }
     * })
     * 
     */
    delete<T extends AnomalyDeleteArgs>(args: SelectSubset<T, AnomalyDeleteArgs<ExtArgs>>): Prisma__AnomalyClient<$Result.GetResult<Prisma.$AnomalyPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Anomaly.
     * @param {AnomalyUpdateArgs} args - Arguments to update one Anomaly.
     * @example
     * // Update one Anomaly
     * const anomaly = await prisma.anomaly.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnomalyUpdateArgs>(args: SelectSubset<T, AnomalyUpdateArgs<ExtArgs>>): Prisma__AnomalyClient<$Result.GetResult<Prisma.$AnomalyPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Anomalies.
     * @param {AnomalyDeleteManyArgs} args - Arguments to filter Anomalies to delete.
     * @example
     * // Delete a few Anomalies
     * const { count } = await prisma.anomaly.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnomalyDeleteManyArgs>(args?: SelectSubset<T, AnomalyDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Anomalies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnomalyUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Anomalies
     * const anomaly = await prisma.anomaly.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnomalyUpdateManyArgs>(args: SelectSubset<T, AnomalyUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Anomaly.
     * @param {AnomalyUpsertArgs} args - Arguments to update or create a Anomaly.
     * @example
     * // Update or create a Anomaly
     * const anomaly = await prisma.anomaly.upsert({
     *   create: {
     *     // ... data to create a Anomaly
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Anomaly we want to update
     *   }
     * })
     */
    upsert<T extends AnomalyUpsertArgs>(args: SelectSubset<T, AnomalyUpsertArgs<ExtArgs>>): Prisma__AnomalyClient<$Result.GetResult<Prisma.$AnomalyPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Anomalies.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnomalyCountArgs} args - Arguments to filter Anomalies to count.
     * @example
     * // Count the number of Anomalies
     * const count = await prisma.anomaly.count({
     *   where: {
     *     // ... the filter for the Anomalies we want to count
     *   }
     * })
    **/
    count<T extends AnomalyCountArgs>(
      args?: Subset<T, AnomalyCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnomalyCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Anomaly.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnomalyAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AnomalyAggregateArgs>(args: Subset<T, AnomalyAggregateArgs>): Prisma.PrismaPromise<GetAnomalyAggregateType<T>>

    /**
     * Group by Anomaly.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnomalyGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AnomalyGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnomalyGroupByArgs['orderBy'] }
        : { orderBy?: AnomalyGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AnomalyGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnomalyGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Anomaly model
   */
  readonly fields: AnomalyFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Anomaly.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnomalyClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    network<T extends NetworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NetworkDefaultArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Anomaly model
   */
  interface AnomalyFieldRefs {
    readonly id: FieldRef<"Anomaly", 'Int'>
    readonly networkId: FieldRef<"Anomaly", 'Int'>
    readonly type: FieldRef<"Anomaly", 'String'>
    readonly key: FieldRef<"Anomaly", 'String'>
    readonly details: FieldRef<"Anomaly", 'Json'>
    readonly createdAt: FieldRef<"Anomaly", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Anomaly findUnique
   */
  export type AnomalyFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
    /**
     * Filter, which Anomaly to fetch.
     */
    where: AnomalyWhereUniqueInput
  }

  /**
   * Anomaly findUniqueOrThrow
   */
  export type AnomalyFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
    /**
     * Filter, which Anomaly to fetch.
     */
    where: AnomalyWhereUniqueInput
  }

  /**
   * Anomaly findFirst
   */
  export type AnomalyFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
    /**
     * Filter, which Anomaly to fetch.
     */
    where?: AnomalyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Anomalies to fetch.
     */
    orderBy?: AnomalyOrderByWithRelationInput | AnomalyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Anomalies.
     */
    cursor?: AnomalyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Anomalies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Anomalies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Anomalies.
     */
    distinct?: AnomalyScalarFieldEnum | AnomalyScalarFieldEnum[]
  }

  /**
   * Anomaly findFirstOrThrow
   */
  export type AnomalyFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
    /**
     * Filter, which Anomaly to fetch.
     */
    where?: AnomalyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Anomalies to fetch.
     */
    orderBy?: AnomalyOrderByWithRelationInput | AnomalyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Anomalies.
     */
    cursor?: AnomalyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Anomalies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Anomalies.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Anomalies.
     */
    distinct?: AnomalyScalarFieldEnum | AnomalyScalarFieldEnum[]
  }

  /**
   * Anomaly findMany
   */
  export type AnomalyFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
    /**
     * Filter, which Anomalies to fetch.
     */
    where?: AnomalyWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Anomalies to fetch.
     */
    orderBy?: AnomalyOrderByWithRelationInput | AnomalyOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Anomalies.
     */
    cursor?: AnomalyWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Anomalies from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Anomalies.
     */
    skip?: number
    distinct?: AnomalyScalarFieldEnum | AnomalyScalarFieldEnum[]
  }

  /**
   * Anomaly create
   */
  export type AnomalyCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
    /**
     * The data needed to create a Anomaly.
     */
    data: XOR<AnomalyCreateInput, AnomalyUncheckedCreateInput>
  }

  /**
   * Anomaly createMany
   */
  export type AnomalyCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Anomalies.
     */
    data: AnomalyCreateManyInput | AnomalyCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Anomaly update
   */
  export type AnomalyUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
    /**
     * The data needed to update a Anomaly.
     */
    data: XOR<AnomalyUpdateInput, AnomalyUncheckedUpdateInput>
    /**
     * Choose, which Anomaly to update.
     */
    where: AnomalyWhereUniqueInput
  }

  /**
   * Anomaly updateMany
   */
  export type AnomalyUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Anomalies.
     */
    data: XOR<AnomalyUpdateManyMutationInput, AnomalyUncheckedUpdateManyInput>
    /**
     * Filter which Anomalies to update
     */
    where?: AnomalyWhereInput
    /**
     * Limit how many Anomalies to update.
     */
    limit?: number
  }

  /**
   * Anomaly upsert
   */
  export type AnomalyUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
    /**
     * The filter to search for the Anomaly to update in case it exists.
     */
    where: AnomalyWhereUniqueInput
    /**
     * In case the Anomaly found by the `where` argument doesn't exist, create a new Anomaly with this data.
     */
    create: XOR<AnomalyCreateInput, AnomalyUncheckedCreateInput>
    /**
     * In case the Anomaly was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnomalyUpdateInput, AnomalyUncheckedUpdateInput>
  }

  /**
   * Anomaly delete
   */
  export type AnomalyDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
    /**
     * Filter which Anomaly to delete.
     */
    where: AnomalyWhereUniqueInput
  }

  /**
   * Anomaly deleteMany
   */
  export type AnomalyDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Anomalies to delete
     */
    where?: AnomalyWhereInput
    /**
     * Limit how many Anomalies to delete.
     */
    limit?: number
  }

  /**
   * Anomaly without action
   */
  export type AnomalyDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Anomaly
     */
    select?: AnomalySelect<ExtArgs> | null
    /**
     * Omit specific fields from the Anomaly
     */
    omit?: AnomalyOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnomalyInclude<ExtArgs> | null
  }


  /**
   * Model NetworkStats
   */

  export type AggregateNetworkStats = {
    _count: NetworkStatsCountAggregateOutputType | null
    _avg: NetworkStatsAvgAggregateOutputType | null
    _sum: NetworkStatsSumAggregateOutputType | null
    _min: NetworkStatsMinAggregateOutputType | null
    _max: NetworkStatsMaxAggregateOutputType | null
  }

  export type NetworkStatsAvgAggregateOutputType = {
    id: number | null
    networkId: number | null
    totalBlocks: number | null
    totalEvents: number | null
    totalTxs: number | null
    avgBlockTime: number | null
    peakTps: number | null
  }

  export type NetworkStatsSumAggregateOutputType = {
    id: number | null
    networkId: number | null
    totalBlocks: bigint | null
    totalEvents: bigint | null
    totalTxs: bigint | null
    avgBlockTime: number | null
    peakTps: number | null
  }

  export type NetworkStatsMinAggregateOutputType = {
    id: number | null
    networkId: number | null
    date: Date | null
    totalBlocks: bigint | null
    totalEvents: bigint | null
    totalTxs: bigint | null
    avgBlockTime: number | null
    peakTps: number | null
    createdAt: Date | null
  }

  export type NetworkStatsMaxAggregateOutputType = {
    id: number | null
    networkId: number | null
    date: Date | null
    totalBlocks: bigint | null
    totalEvents: bigint | null
    totalTxs: bigint | null
    avgBlockTime: number | null
    peakTps: number | null
    createdAt: Date | null
  }

  export type NetworkStatsCountAggregateOutputType = {
    id: number
    networkId: number
    date: number
    totalBlocks: number
    totalEvents: number
    totalTxs: number
    avgBlockTime: number
    peakTps: number
    createdAt: number
    _all: number
  }


  export type NetworkStatsAvgAggregateInputType = {
    id?: true
    networkId?: true
    totalBlocks?: true
    totalEvents?: true
    totalTxs?: true
    avgBlockTime?: true
    peakTps?: true
  }

  export type NetworkStatsSumAggregateInputType = {
    id?: true
    networkId?: true
    totalBlocks?: true
    totalEvents?: true
    totalTxs?: true
    avgBlockTime?: true
    peakTps?: true
  }

  export type NetworkStatsMinAggregateInputType = {
    id?: true
    networkId?: true
    date?: true
    totalBlocks?: true
    totalEvents?: true
    totalTxs?: true
    avgBlockTime?: true
    peakTps?: true
    createdAt?: true
  }

  export type NetworkStatsMaxAggregateInputType = {
    id?: true
    networkId?: true
    date?: true
    totalBlocks?: true
    totalEvents?: true
    totalTxs?: true
    avgBlockTime?: true
    peakTps?: true
    createdAt?: true
  }

  export type NetworkStatsCountAggregateInputType = {
    id?: true
    networkId?: true
    date?: true
    totalBlocks?: true
    totalEvents?: true
    totalTxs?: true
    avgBlockTime?: true
    peakTps?: true
    createdAt?: true
    _all?: true
  }

  export type NetworkStatsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NetworkStats to aggregate.
     */
    where?: NetworkStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NetworkStats to fetch.
     */
    orderBy?: NetworkStatsOrderByWithRelationInput | NetworkStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: NetworkStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NetworkStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NetworkStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned NetworkStats
    **/
    _count?: true | NetworkStatsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: NetworkStatsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: NetworkStatsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: NetworkStatsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: NetworkStatsMaxAggregateInputType
  }

  export type GetNetworkStatsAggregateType<T extends NetworkStatsAggregateArgs> = {
        [P in keyof T & keyof AggregateNetworkStats]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateNetworkStats[P]>
      : GetScalarType<T[P], AggregateNetworkStats[P]>
  }




  export type NetworkStatsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: NetworkStatsWhereInput
    orderBy?: NetworkStatsOrderByWithAggregationInput | NetworkStatsOrderByWithAggregationInput[]
    by: NetworkStatsScalarFieldEnum[] | NetworkStatsScalarFieldEnum
    having?: NetworkStatsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: NetworkStatsCountAggregateInputType | true
    _avg?: NetworkStatsAvgAggregateInputType
    _sum?: NetworkStatsSumAggregateInputType
    _min?: NetworkStatsMinAggregateInputType
    _max?: NetworkStatsMaxAggregateInputType
  }

  export type NetworkStatsGroupByOutputType = {
    id: number
    networkId: number
    date: Date
    totalBlocks: bigint
    totalEvents: bigint
    totalTxs: bigint
    avgBlockTime: number
    peakTps: number
    createdAt: Date
    _count: NetworkStatsCountAggregateOutputType | null
    _avg: NetworkStatsAvgAggregateOutputType | null
    _sum: NetworkStatsSumAggregateOutputType | null
    _min: NetworkStatsMinAggregateOutputType | null
    _max: NetworkStatsMaxAggregateOutputType | null
  }

  type GetNetworkStatsGroupByPayload<T extends NetworkStatsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<NetworkStatsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof NetworkStatsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], NetworkStatsGroupByOutputType[P]>
            : GetScalarType<T[P], NetworkStatsGroupByOutputType[P]>
        }
      >
    >


  export type NetworkStatsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    networkId?: boolean
    date?: boolean
    totalBlocks?: boolean
    totalEvents?: boolean
    totalTxs?: boolean
    avgBlockTime?: boolean
    peakTps?: boolean
    createdAt?: boolean
    network?: boolean | NetworkDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["networkStats"]>



  export type NetworkStatsSelectScalar = {
    id?: boolean
    networkId?: boolean
    date?: boolean
    totalBlocks?: boolean
    totalEvents?: boolean
    totalTxs?: boolean
    avgBlockTime?: boolean
    peakTps?: boolean
    createdAt?: boolean
  }

  export type NetworkStatsOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "networkId" | "date" | "totalBlocks" | "totalEvents" | "totalTxs" | "avgBlockTime" | "peakTps" | "createdAt", ExtArgs["result"]["networkStats"]>
  export type NetworkStatsInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    network?: boolean | NetworkDefaultArgs<ExtArgs>
  }

  export type $NetworkStatsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "NetworkStats"
    objects: {
      network: Prisma.$NetworkPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      networkId: number
      date: Date
      totalBlocks: bigint
      totalEvents: bigint
      totalTxs: bigint
      avgBlockTime: number
      peakTps: number
      createdAt: Date
    }, ExtArgs["result"]["networkStats"]>
    composites: {}
  }

  type NetworkStatsGetPayload<S extends boolean | null | undefined | NetworkStatsDefaultArgs> = $Result.GetResult<Prisma.$NetworkStatsPayload, S>

  type NetworkStatsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<NetworkStatsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: NetworkStatsCountAggregateInputType | true
    }

  export interface NetworkStatsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['NetworkStats'], meta: { name: 'NetworkStats' } }
    /**
     * Find zero or one NetworkStats that matches the filter.
     * @param {NetworkStatsFindUniqueArgs} args - Arguments to find a NetworkStats
     * @example
     * // Get one NetworkStats
     * const networkStats = await prisma.networkStats.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends NetworkStatsFindUniqueArgs>(args: SelectSubset<T, NetworkStatsFindUniqueArgs<ExtArgs>>): Prisma__NetworkStatsClient<$Result.GetResult<Prisma.$NetworkStatsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one NetworkStats that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {NetworkStatsFindUniqueOrThrowArgs} args - Arguments to find a NetworkStats
     * @example
     * // Get one NetworkStats
     * const networkStats = await prisma.networkStats.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends NetworkStatsFindUniqueOrThrowArgs>(args: SelectSubset<T, NetworkStatsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__NetworkStatsClient<$Result.GetResult<Prisma.$NetworkStatsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NetworkStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkStatsFindFirstArgs} args - Arguments to find a NetworkStats
     * @example
     * // Get one NetworkStats
     * const networkStats = await prisma.networkStats.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends NetworkStatsFindFirstArgs>(args?: SelectSubset<T, NetworkStatsFindFirstArgs<ExtArgs>>): Prisma__NetworkStatsClient<$Result.GetResult<Prisma.$NetworkStatsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first NetworkStats that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkStatsFindFirstOrThrowArgs} args - Arguments to find a NetworkStats
     * @example
     * // Get one NetworkStats
     * const networkStats = await prisma.networkStats.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends NetworkStatsFindFirstOrThrowArgs>(args?: SelectSubset<T, NetworkStatsFindFirstOrThrowArgs<ExtArgs>>): Prisma__NetworkStatsClient<$Result.GetResult<Prisma.$NetworkStatsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more NetworkStats that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkStatsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all NetworkStats
     * const networkStats = await prisma.networkStats.findMany()
     * 
     * // Get first 10 NetworkStats
     * const networkStats = await prisma.networkStats.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const networkStatsWithIdOnly = await prisma.networkStats.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends NetworkStatsFindManyArgs>(args?: SelectSubset<T, NetworkStatsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$NetworkStatsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a NetworkStats.
     * @param {NetworkStatsCreateArgs} args - Arguments to create a NetworkStats.
     * @example
     * // Create one NetworkStats
     * const NetworkStats = await prisma.networkStats.create({
     *   data: {
     *     // ... data to create a NetworkStats
     *   }
     * })
     * 
     */
    create<T extends NetworkStatsCreateArgs>(args: SelectSubset<T, NetworkStatsCreateArgs<ExtArgs>>): Prisma__NetworkStatsClient<$Result.GetResult<Prisma.$NetworkStatsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many NetworkStats.
     * @param {NetworkStatsCreateManyArgs} args - Arguments to create many NetworkStats.
     * @example
     * // Create many NetworkStats
     * const networkStats = await prisma.networkStats.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends NetworkStatsCreateManyArgs>(args?: SelectSubset<T, NetworkStatsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Delete a NetworkStats.
     * @param {NetworkStatsDeleteArgs} args - Arguments to delete one NetworkStats.
     * @example
     * // Delete one NetworkStats
     * const NetworkStats = await prisma.networkStats.delete({
     *   where: {
     *     // ... filter to delete one NetworkStats
     *   }
     * })
     * 
     */
    delete<T extends NetworkStatsDeleteArgs>(args: SelectSubset<T, NetworkStatsDeleteArgs<ExtArgs>>): Prisma__NetworkStatsClient<$Result.GetResult<Prisma.$NetworkStatsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one NetworkStats.
     * @param {NetworkStatsUpdateArgs} args - Arguments to update one NetworkStats.
     * @example
     * // Update one NetworkStats
     * const networkStats = await prisma.networkStats.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends NetworkStatsUpdateArgs>(args: SelectSubset<T, NetworkStatsUpdateArgs<ExtArgs>>): Prisma__NetworkStatsClient<$Result.GetResult<Prisma.$NetworkStatsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more NetworkStats.
     * @param {NetworkStatsDeleteManyArgs} args - Arguments to filter NetworkStats to delete.
     * @example
     * // Delete a few NetworkStats
     * const { count } = await prisma.networkStats.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends NetworkStatsDeleteManyArgs>(args?: SelectSubset<T, NetworkStatsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more NetworkStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkStatsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many NetworkStats
     * const networkStats = await prisma.networkStats.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends NetworkStatsUpdateManyArgs>(args: SelectSubset<T, NetworkStatsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one NetworkStats.
     * @param {NetworkStatsUpsertArgs} args - Arguments to update or create a NetworkStats.
     * @example
     * // Update or create a NetworkStats
     * const networkStats = await prisma.networkStats.upsert({
     *   create: {
     *     // ... data to create a NetworkStats
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the NetworkStats we want to update
     *   }
     * })
     */
    upsert<T extends NetworkStatsUpsertArgs>(args: SelectSubset<T, NetworkStatsUpsertArgs<ExtArgs>>): Prisma__NetworkStatsClient<$Result.GetResult<Prisma.$NetworkStatsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of NetworkStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkStatsCountArgs} args - Arguments to filter NetworkStats to count.
     * @example
     * // Count the number of NetworkStats
     * const count = await prisma.networkStats.count({
     *   where: {
     *     // ... the filter for the NetworkStats we want to count
     *   }
     * })
    **/
    count<T extends NetworkStatsCountArgs>(
      args?: Subset<T, NetworkStatsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], NetworkStatsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a NetworkStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkStatsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends NetworkStatsAggregateArgs>(args: Subset<T, NetworkStatsAggregateArgs>): Prisma.PrismaPromise<GetNetworkStatsAggregateType<T>>

    /**
     * Group by NetworkStats.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {NetworkStatsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends NetworkStatsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: NetworkStatsGroupByArgs['orderBy'] }
        : { orderBy?: NetworkStatsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, NetworkStatsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetNetworkStatsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the NetworkStats model
   */
  readonly fields: NetworkStatsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for NetworkStats.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__NetworkStatsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    network<T extends NetworkDefaultArgs<ExtArgs> = {}>(args?: Subset<T, NetworkDefaultArgs<ExtArgs>>): Prisma__NetworkClient<$Result.GetResult<Prisma.$NetworkPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the NetworkStats model
   */
  interface NetworkStatsFieldRefs {
    readonly id: FieldRef<"NetworkStats", 'Int'>
    readonly networkId: FieldRef<"NetworkStats", 'Int'>
    readonly date: FieldRef<"NetworkStats", 'DateTime'>
    readonly totalBlocks: FieldRef<"NetworkStats", 'BigInt'>
    readonly totalEvents: FieldRef<"NetworkStats", 'BigInt'>
    readonly totalTxs: FieldRef<"NetworkStats", 'BigInt'>
    readonly avgBlockTime: FieldRef<"NetworkStats", 'Float'>
    readonly peakTps: FieldRef<"NetworkStats", 'Float'>
    readonly createdAt: FieldRef<"NetworkStats", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * NetworkStats findUnique
   */
  export type NetworkStatsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
    /**
     * Filter, which NetworkStats to fetch.
     */
    where: NetworkStatsWhereUniqueInput
  }

  /**
   * NetworkStats findUniqueOrThrow
   */
  export type NetworkStatsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
    /**
     * Filter, which NetworkStats to fetch.
     */
    where: NetworkStatsWhereUniqueInput
  }

  /**
   * NetworkStats findFirst
   */
  export type NetworkStatsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
    /**
     * Filter, which NetworkStats to fetch.
     */
    where?: NetworkStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NetworkStats to fetch.
     */
    orderBy?: NetworkStatsOrderByWithRelationInput | NetworkStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NetworkStats.
     */
    cursor?: NetworkStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NetworkStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NetworkStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NetworkStats.
     */
    distinct?: NetworkStatsScalarFieldEnum | NetworkStatsScalarFieldEnum[]
  }

  /**
   * NetworkStats findFirstOrThrow
   */
  export type NetworkStatsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
    /**
     * Filter, which NetworkStats to fetch.
     */
    where?: NetworkStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NetworkStats to fetch.
     */
    orderBy?: NetworkStatsOrderByWithRelationInput | NetworkStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for NetworkStats.
     */
    cursor?: NetworkStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NetworkStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NetworkStats.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of NetworkStats.
     */
    distinct?: NetworkStatsScalarFieldEnum | NetworkStatsScalarFieldEnum[]
  }

  /**
   * NetworkStats findMany
   */
  export type NetworkStatsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
    /**
     * Filter, which NetworkStats to fetch.
     */
    where?: NetworkStatsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of NetworkStats to fetch.
     */
    orderBy?: NetworkStatsOrderByWithRelationInput | NetworkStatsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing NetworkStats.
     */
    cursor?: NetworkStatsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` NetworkStats from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` NetworkStats.
     */
    skip?: number
    distinct?: NetworkStatsScalarFieldEnum | NetworkStatsScalarFieldEnum[]
  }

  /**
   * NetworkStats create
   */
  export type NetworkStatsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
    /**
     * The data needed to create a NetworkStats.
     */
    data: XOR<NetworkStatsCreateInput, NetworkStatsUncheckedCreateInput>
  }

  /**
   * NetworkStats createMany
   */
  export type NetworkStatsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many NetworkStats.
     */
    data: NetworkStatsCreateManyInput | NetworkStatsCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * NetworkStats update
   */
  export type NetworkStatsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
    /**
     * The data needed to update a NetworkStats.
     */
    data: XOR<NetworkStatsUpdateInput, NetworkStatsUncheckedUpdateInput>
    /**
     * Choose, which NetworkStats to update.
     */
    where: NetworkStatsWhereUniqueInput
  }

  /**
   * NetworkStats updateMany
   */
  export type NetworkStatsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update NetworkStats.
     */
    data: XOR<NetworkStatsUpdateManyMutationInput, NetworkStatsUncheckedUpdateManyInput>
    /**
     * Filter which NetworkStats to update
     */
    where?: NetworkStatsWhereInput
    /**
     * Limit how many NetworkStats to update.
     */
    limit?: number
  }

  /**
   * NetworkStats upsert
   */
  export type NetworkStatsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
    /**
     * The filter to search for the NetworkStats to update in case it exists.
     */
    where: NetworkStatsWhereUniqueInput
    /**
     * In case the NetworkStats found by the `where` argument doesn't exist, create a new NetworkStats with this data.
     */
    create: XOR<NetworkStatsCreateInput, NetworkStatsUncheckedCreateInput>
    /**
     * In case the NetworkStats was found with the provided `where` argument, update it with this data.
     */
    update: XOR<NetworkStatsUpdateInput, NetworkStatsUncheckedUpdateInput>
  }

  /**
   * NetworkStats delete
   */
  export type NetworkStatsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
    /**
     * Filter which NetworkStats to delete.
     */
    where: NetworkStatsWhereUniqueInput
  }

  /**
   * NetworkStats deleteMany
   */
  export type NetworkStatsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which NetworkStats to delete
     */
    where?: NetworkStatsWhereInput
    /**
     * Limit how many NetworkStats to delete.
     */
    limit?: number
  }

  /**
   * NetworkStats without action
   */
  export type NetworkStatsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the NetworkStats
     */
    select?: NetworkStatsSelect<ExtArgs> | null
    /**
     * Omit specific fields from the NetworkStats
     */
    omit?: NetworkStatsOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: NetworkStatsInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const NetworkScalarFieldEnum: {
    id: 'id',
    name: 'name',
    chainId: 'chainId',
    displayName: 'displayName',
    rpcUrls: 'rpcUrls',
    wsUrls: 'wsUrls',
    startBlock: 'startBlock',
    confirmations: 'confirmations',
    scanBlockSpan: 'scanBlockSpan',
    parallelRequests: 'parallelRequests',
    isActive: 'isActive',
    lastBlock: 'lastBlock',
    lastUpdated: 'lastUpdated',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type NetworkScalarFieldEnum = (typeof NetworkScalarFieldEnum)[keyof typeof NetworkScalarFieldEnum]


  export const ContractScalarFieldEnum: {
    id: 'id',
    networkId: 'networkId',
    address: 'address',
    name: 'name',
    abiVersion: 'abiVersion',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type ContractScalarFieldEnum = (typeof ContractScalarFieldEnum)[keyof typeof ContractScalarFieldEnum]


  export const BlockScalarFieldEnum: {
    id: 'id',
    networkId: 'networkId',
    blockNumber: 'blockNumber',
    blockHash: 'blockHash',
    parentHash: 'parentHash',
    timestamp: 'timestamp',
    finalized: 'finalized',
    gasUsed: 'gasUsed',
    gasLimit: 'gasLimit',
    size: 'size',
    txCount: 'txCount',
    createdAt: 'createdAt'
  };

  export type BlockScalarFieldEnum = (typeof BlockScalarFieldEnum)[keyof typeof BlockScalarFieldEnum]


  export const EventScalarFieldEnum: {
    id: 'id',
    networkId: 'networkId',
    blockNumber: 'blockNumber',
    txHash: 'txHash',
    logIndex: 'logIndex',
    contractAddress: 'contractAddress',
    eventName: 'eventName',
    eventSignature: 'eventSignature',
    args: 'args',
    removed: 'removed',
    timestamp: 'timestamp',
    createdAt: 'createdAt'
  };

  export type EventScalarFieldEnum = (typeof EventScalarFieldEnum)[keyof typeof EventScalarFieldEnum]


  export const FunctionCallScalarFieldEnum: {
    id: 'id',
    networkId: 'networkId',
    blockNumber: 'blockNumber',
    txHash: 'txHash',
    contractAddress: 'contractAddress',
    methodName: 'methodName',
    methodSignature: 'methodSignature',
    args: 'args',
    from: 'from',
    value: 'value',
    status: 'status',
    gasUsed: 'gasUsed',
    timestamp: 'timestamp',
    createdAt: 'createdAt'
  };

  export type FunctionCallScalarFieldEnum = (typeof FunctionCallScalarFieldEnum)[keyof typeof FunctionCallScalarFieldEnum]


  export const CheckpointScalarFieldEnum: {
    id: 'id',
    networkId: 'networkId',
    lastProcessedBlock: 'lastProcessedBlock',
    updatedAt: 'updatedAt'
  };

  export type CheckpointScalarFieldEnum = (typeof CheckpointScalarFieldEnum)[keyof typeof CheckpointScalarFieldEnum]


  export const AnomalyScalarFieldEnum: {
    id: 'id',
    networkId: 'networkId',
    type: 'type',
    key: 'key',
    details: 'details',
    createdAt: 'createdAt'
  };

  export type AnomalyScalarFieldEnum = (typeof AnomalyScalarFieldEnum)[keyof typeof AnomalyScalarFieldEnum]


  export const NetworkStatsScalarFieldEnum: {
    id: 'id',
    networkId: 'networkId',
    date: 'date',
    totalBlocks: 'totalBlocks',
    totalEvents: 'totalEvents',
    totalTxs: 'totalTxs',
    avgBlockTime: 'avgBlockTime',
    peakTps: 'peakTps',
    createdAt: 'createdAt'
  };

  export type NetworkStatsScalarFieldEnum = (typeof NetworkStatsScalarFieldEnum)[keyof typeof NetworkStatsScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const NetworkOrderByRelevanceFieldEnum: {
    name: 'name',
    displayName: 'displayName'
  };

  export type NetworkOrderByRelevanceFieldEnum = (typeof NetworkOrderByRelevanceFieldEnum)[keyof typeof NetworkOrderByRelevanceFieldEnum]


  export const ContractOrderByRelevanceFieldEnum: {
    address: 'address',
    name: 'name',
    abiVersion: 'abiVersion'
  };

  export type ContractOrderByRelevanceFieldEnum = (typeof ContractOrderByRelevanceFieldEnum)[keyof typeof ContractOrderByRelevanceFieldEnum]


  export const BlockOrderByRelevanceFieldEnum: {
    blockHash: 'blockHash',
    parentHash: 'parentHash'
  };

  export type BlockOrderByRelevanceFieldEnum = (typeof BlockOrderByRelevanceFieldEnum)[keyof typeof BlockOrderByRelevanceFieldEnum]


  export const EventOrderByRelevanceFieldEnum: {
    txHash: 'txHash',
    contractAddress: 'contractAddress',
    eventName: 'eventName',
    eventSignature: 'eventSignature'
  };

  export type EventOrderByRelevanceFieldEnum = (typeof EventOrderByRelevanceFieldEnum)[keyof typeof EventOrderByRelevanceFieldEnum]


  export const FunctionCallOrderByRelevanceFieldEnum: {
    txHash: 'txHash',
    contractAddress: 'contractAddress',
    methodName: 'methodName',
    methodSignature: 'methodSignature',
    from: 'from',
    value: 'value'
  };

  export type FunctionCallOrderByRelevanceFieldEnum = (typeof FunctionCallOrderByRelevanceFieldEnum)[keyof typeof FunctionCallOrderByRelevanceFieldEnum]


  export const AnomalyOrderByRelevanceFieldEnum: {
    type: 'type',
    key: 'key'
  };

  export type AnomalyOrderByRelevanceFieldEnum = (typeof AnomalyOrderByRelevanceFieldEnum)[keyof typeof AnomalyOrderByRelevanceFieldEnum]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type NetworkWhereInput = {
    AND?: NetworkWhereInput | NetworkWhereInput[]
    OR?: NetworkWhereInput[]
    NOT?: NetworkWhereInput | NetworkWhereInput[]
    id?: IntFilter<"Network"> | number
    name?: StringFilter<"Network"> | string
    chainId?: BigIntFilter<"Network"> | bigint | number
    displayName?: StringFilter<"Network"> | string
    rpcUrls?: JsonFilter<"Network">
    wsUrls?: JsonNullableFilter<"Network">
    startBlock?: BigIntFilter<"Network"> | bigint | number
    confirmations?: IntFilter<"Network"> | number
    scanBlockSpan?: IntFilter<"Network"> | number
    parallelRequests?: IntFilter<"Network"> | number
    isActive?: BoolFilter<"Network"> | boolean
    lastBlock?: BigIntNullableFilter<"Network"> | bigint | number | null
    lastUpdated?: DateTimeFilter<"Network"> | Date | string
    createdAt?: DateTimeFilter<"Network"> | Date | string
    updatedAt?: DateTimeFilter<"Network"> | Date | string
    contracts?: ContractListRelationFilter
    blocks?: BlockListRelationFilter
    events?: EventListRelationFilter
    functionCalls?: FunctionCallListRelationFilter
    checkpoints?: CheckpointListRelationFilter
    anomalies?: AnomalyListRelationFilter
    networkStats?: NetworkStatsListRelationFilter
  }

  export type NetworkOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    chainId?: SortOrder
    displayName?: SortOrder
    rpcUrls?: SortOrder
    wsUrls?: SortOrderInput | SortOrder
    startBlock?: SortOrder
    confirmations?: SortOrder
    scanBlockSpan?: SortOrder
    parallelRequests?: SortOrder
    isActive?: SortOrder
    lastBlock?: SortOrderInput | SortOrder
    lastUpdated?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    contracts?: ContractOrderByRelationAggregateInput
    blocks?: BlockOrderByRelationAggregateInput
    events?: EventOrderByRelationAggregateInput
    functionCalls?: FunctionCallOrderByRelationAggregateInput
    checkpoints?: CheckpointOrderByRelationAggregateInput
    anomalies?: AnomalyOrderByRelationAggregateInput
    networkStats?: NetworkStatsOrderByRelationAggregateInput
    _relevance?: NetworkOrderByRelevanceInput
  }

  export type NetworkWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    chainId?: bigint | number
    AND?: NetworkWhereInput | NetworkWhereInput[]
    OR?: NetworkWhereInput[]
    NOT?: NetworkWhereInput | NetworkWhereInput[]
    displayName?: StringFilter<"Network"> | string
    rpcUrls?: JsonFilter<"Network">
    wsUrls?: JsonNullableFilter<"Network">
    startBlock?: BigIntFilter<"Network"> | bigint | number
    confirmations?: IntFilter<"Network"> | number
    scanBlockSpan?: IntFilter<"Network"> | number
    parallelRequests?: IntFilter<"Network"> | number
    isActive?: BoolFilter<"Network"> | boolean
    lastBlock?: BigIntNullableFilter<"Network"> | bigint | number | null
    lastUpdated?: DateTimeFilter<"Network"> | Date | string
    createdAt?: DateTimeFilter<"Network"> | Date | string
    updatedAt?: DateTimeFilter<"Network"> | Date | string
    contracts?: ContractListRelationFilter
    blocks?: BlockListRelationFilter
    events?: EventListRelationFilter
    functionCalls?: FunctionCallListRelationFilter
    checkpoints?: CheckpointListRelationFilter
    anomalies?: AnomalyListRelationFilter
    networkStats?: NetworkStatsListRelationFilter
  }, "id" | "name" | "chainId">

  export type NetworkOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    chainId?: SortOrder
    displayName?: SortOrder
    rpcUrls?: SortOrder
    wsUrls?: SortOrderInput | SortOrder
    startBlock?: SortOrder
    confirmations?: SortOrder
    scanBlockSpan?: SortOrder
    parallelRequests?: SortOrder
    isActive?: SortOrder
    lastBlock?: SortOrderInput | SortOrder
    lastUpdated?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: NetworkCountOrderByAggregateInput
    _avg?: NetworkAvgOrderByAggregateInput
    _max?: NetworkMaxOrderByAggregateInput
    _min?: NetworkMinOrderByAggregateInput
    _sum?: NetworkSumOrderByAggregateInput
  }

  export type NetworkScalarWhereWithAggregatesInput = {
    AND?: NetworkScalarWhereWithAggregatesInput | NetworkScalarWhereWithAggregatesInput[]
    OR?: NetworkScalarWhereWithAggregatesInput[]
    NOT?: NetworkScalarWhereWithAggregatesInput | NetworkScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Network"> | number
    name?: StringWithAggregatesFilter<"Network"> | string
    chainId?: BigIntWithAggregatesFilter<"Network"> | bigint | number
    displayName?: StringWithAggregatesFilter<"Network"> | string
    rpcUrls?: JsonWithAggregatesFilter<"Network">
    wsUrls?: JsonNullableWithAggregatesFilter<"Network">
    startBlock?: BigIntWithAggregatesFilter<"Network"> | bigint | number
    confirmations?: IntWithAggregatesFilter<"Network"> | number
    scanBlockSpan?: IntWithAggregatesFilter<"Network"> | number
    parallelRequests?: IntWithAggregatesFilter<"Network"> | number
    isActive?: BoolWithAggregatesFilter<"Network"> | boolean
    lastBlock?: BigIntNullableWithAggregatesFilter<"Network"> | bigint | number | null
    lastUpdated?: DateTimeWithAggregatesFilter<"Network"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Network"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Network"> | Date | string
  }

  export type ContractWhereInput = {
    AND?: ContractWhereInput | ContractWhereInput[]
    OR?: ContractWhereInput[]
    NOT?: ContractWhereInput | ContractWhereInput[]
    id?: IntFilter<"Contract"> | number
    networkId?: IntFilter<"Contract"> | number
    address?: StringFilter<"Contract"> | string
    name?: StringFilter<"Contract"> | string
    abiVersion?: StringFilter<"Contract"> | string
    isActive?: BoolFilter<"Contract"> | boolean
    createdAt?: DateTimeFilter<"Contract"> | Date | string
    updatedAt?: DateTimeFilter<"Contract"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
    events?: EventListRelationFilter
    functionCalls?: FunctionCallListRelationFilter
  }

  export type ContractOrderByWithRelationInput = {
    id?: SortOrder
    networkId?: SortOrder
    address?: SortOrder
    name?: SortOrder
    abiVersion?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    network?: NetworkOrderByWithRelationInput
    events?: EventOrderByRelationAggregateInput
    functionCalls?: FunctionCallOrderByRelationAggregateInput
    _relevance?: ContractOrderByRelevanceInput
  }

  export type ContractWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    networkId_address?: ContractNetworkIdAddressCompoundUniqueInput
    AND?: ContractWhereInput | ContractWhereInput[]
    OR?: ContractWhereInput[]
    NOT?: ContractWhereInput | ContractWhereInput[]
    networkId?: IntFilter<"Contract"> | number
    address?: StringFilter<"Contract"> | string
    name?: StringFilter<"Contract"> | string
    abiVersion?: StringFilter<"Contract"> | string
    isActive?: BoolFilter<"Contract"> | boolean
    createdAt?: DateTimeFilter<"Contract"> | Date | string
    updatedAt?: DateTimeFilter<"Contract"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
    events?: EventListRelationFilter
    functionCalls?: FunctionCallListRelationFilter
  }, "id" | "networkId_address">

  export type ContractOrderByWithAggregationInput = {
    id?: SortOrder
    networkId?: SortOrder
    address?: SortOrder
    name?: SortOrder
    abiVersion?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: ContractCountOrderByAggregateInput
    _avg?: ContractAvgOrderByAggregateInput
    _max?: ContractMaxOrderByAggregateInput
    _min?: ContractMinOrderByAggregateInput
    _sum?: ContractSumOrderByAggregateInput
  }

  export type ContractScalarWhereWithAggregatesInput = {
    AND?: ContractScalarWhereWithAggregatesInput | ContractScalarWhereWithAggregatesInput[]
    OR?: ContractScalarWhereWithAggregatesInput[]
    NOT?: ContractScalarWhereWithAggregatesInput | ContractScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Contract"> | number
    networkId?: IntWithAggregatesFilter<"Contract"> | number
    address?: StringWithAggregatesFilter<"Contract"> | string
    name?: StringWithAggregatesFilter<"Contract"> | string
    abiVersion?: StringWithAggregatesFilter<"Contract"> | string
    isActive?: BoolWithAggregatesFilter<"Contract"> | boolean
    createdAt?: DateTimeWithAggregatesFilter<"Contract"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Contract"> | Date | string
  }

  export type BlockWhereInput = {
    AND?: BlockWhereInput | BlockWhereInput[]
    OR?: BlockWhereInput[]
    NOT?: BlockWhereInput | BlockWhereInput[]
    id?: IntFilter<"Block"> | number
    networkId?: IntFilter<"Block"> | number
    blockNumber?: BigIntFilter<"Block"> | bigint | number
    blockHash?: StringFilter<"Block"> | string
    parentHash?: StringFilter<"Block"> | string
    timestamp?: DateTimeFilter<"Block"> | Date | string
    finalized?: BoolFilter<"Block"> | boolean
    gasUsed?: BigIntNullableFilter<"Block"> | bigint | number | null
    gasLimit?: BigIntNullableFilter<"Block"> | bigint | number | null
    size?: IntNullableFilter<"Block"> | number | null
    txCount?: IntNullableFilter<"Block"> | number | null
    createdAt?: DateTimeFilter<"Block"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
  }

  export type BlockOrderByWithRelationInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    blockHash?: SortOrder
    parentHash?: SortOrder
    timestamp?: SortOrder
    finalized?: SortOrder
    gasUsed?: SortOrderInput | SortOrder
    gasLimit?: SortOrderInput | SortOrder
    size?: SortOrderInput | SortOrder
    txCount?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    network?: NetworkOrderByWithRelationInput
    _relevance?: BlockOrderByRelevanceInput
  }

  export type BlockWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    networkId_blockNumber?: BlockNetworkIdBlockNumberCompoundUniqueInput
    networkId_blockHash?: BlockNetworkIdBlockHashCompoundUniqueInput
    AND?: BlockWhereInput | BlockWhereInput[]
    OR?: BlockWhereInput[]
    NOT?: BlockWhereInput | BlockWhereInput[]
    networkId?: IntFilter<"Block"> | number
    blockNumber?: BigIntFilter<"Block"> | bigint | number
    blockHash?: StringFilter<"Block"> | string
    parentHash?: StringFilter<"Block"> | string
    timestamp?: DateTimeFilter<"Block"> | Date | string
    finalized?: BoolFilter<"Block"> | boolean
    gasUsed?: BigIntNullableFilter<"Block"> | bigint | number | null
    gasLimit?: BigIntNullableFilter<"Block"> | bigint | number | null
    size?: IntNullableFilter<"Block"> | number | null
    txCount?: IntNullableFilter<"Block"> | number | null
    createdAt?: DateTimeFilter<"Block"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
  }, "id" | "networkId_blockNumber" | "networkId_blockHash">

  export type BlockOrderByWithAggregationInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    blockHash?: SortOrder
    parentHash?: SortOrder
    timestamp?: SortOrder
    finalized?: SortOrder
    gasUsed?: SortOrderInput | SortOrder
    gasLimit?: SortOrderInput | SortOrder
    size?: SortOrderInput | SortOrder
    txCount?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: BlockCountOrderByAggregateInput
    _avg?: BlockAvgOrderByAggregateInput
    _max?: BlockMaxOrderByAggregateInput
    _min?: BlockMinOrderByAggregateInput
    _sum?: BlockSumOrderByAggregateInput
  }

  export type BlockScalarWhereWithAggregatesInput = {
    AND?: BlockScalarWhereWithAggregatesInput | BlockScalarWhereWithAggregatesInput[]
    OR?: BlockScalarWhereWithAggregatesInput[]
    NOT?: BlockScalarWhereWithAggregatesInput | BlockScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Block"> | number
    networkId?: IntWithAggregatesFilter<"Block"> | number
    blockNumber?: BigIntWithAggregatesFilter<"Block"> | bigint | number
    blockHash?: StringWithAggregatesFilter<"Block"> | string
    parentHash?: StringWithAggregatesFilter<"Block"> | string
    timestamp?: DateTimeWithAggregatesFilter<"Block"> | Date | string
    finalized?: BoolWithAggregatesFilter<"Block"> | boolean
    gasUsed?: BigIntNullableWithAggregatesFilter<"Block"> | bigint | number | null
    gasLimit?: BigIntNullableWithAggregatesFilter<"Block"> | bigint | number | null
    size?: IntNullableWithAggregatesFilter<"Block"> | number | null
    txCount?: IntNullableWithAggregatesFilter<"Block"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"Block"> | Date | string
  }

  export type EventWhereInput = {
    AND?: EventWhereInput | EventWhereInput[]
    OR?: EventWhereInput[]
    NOT?: EventWhereInput | EventWhereInput[]
    id?: IntFilter<"Event"> | number
    networkId?: IntFilter<"Event"> | number
    blockNumber?: BigIntFilter<"Event"> | bigint | number
    txHash?: StringFilter<"Event"> | string
    logIndex?: IntFilter<"Event"> | number
    contractAddress?: StringFilter<"Event"> | string
    eventName?: StringFilter<"Event"> | string
    eventSignature?: StringFilter<"Event"> | string
    args?: JsonNullableFilter<"Event">
    removed?: BoolFilter<"Event"> | boolean
    timestamp?: DateTimeFilter<"Event"> | Date | string
    createdAt?: DateTimeFilter<"Event"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
    contract?: XOR<ContractScalarRelationFilter, ContractWhereInput>
  }

  export type EventOrderByWithRelationInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    txHash?: SortOrder
    logIndex?: SortOrder
    contractAddress?: SortOrder
    eventName?: SortOrder
    eventSignature?: SortOrder
    args?: SortOrderInput | SortOrder
    removed?: SortOrder
    timestamp?: SortOrder
    createdAt?: SortOrder
    network?: NetworkOrderByWithRelationInput
    contract?: ContractOrderByWithRelationInput
    _relevance?: EventOrderByRelevanceInput
  }

  export type EventWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    networkId_txHash_logIndex?: EventNetworkIdTxHashLogIndexCompoundUniqueInput
    AND?: EventWhereInput | EventWhereInput[]
    OR?: EventWhereInput[]
    NOT?: EventWhereInput | EventWhereInput[]
    networkId?: IntFilter<"Event"> | number
    blockNumber?: BigIntFilter<"Event"> | bigint | number
    txHash?: StringFilter<"Event"> | string
    logIndex?: IntFilter<"Event"> | number
    contractAddress?: StringFilter<"Event"> | string
    eventName?: StringFilter<"Event"> | string
    eventSignature?: StringFilter<"Event"> | string
    args?: JsonNullableFilter<"Event">
    removed?: BoolFilter<"Event"> | boolean
    timestamp?: DateTimeFilter<"Event"> | Date | string
    createdAt?: DateTimeFilter<"Event"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
    contract?: XOR<ContractScalarRelationFilter, ContractWhereInput>
  }, "id" | "networkId_txHash_logIndex">

  export type EventOrderByWithAggregationInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    txHash?: SortOrder
    logIndex?: SortOrder
    contractAddress?: SortOrder
    eventName?: SortOrder
    eventSignature?: SortOrder
    args?: SortOrderInput | SortOrder
    removed?: SortOrder
    timestamp?: SortOrder
    createdAt?: SortOrder
    _count?: EventCountOrderByAggregateInput
    _avg?: EventAvgOrderByAggregateInput
    _max?: EventMaxOrderByAggregateInput
    _min?: EventMinOrderByAggregateInput
    _sum?: EventSumOrderByAggregateInput
  }

  export type EventScalarWhereWithAggregatesInput = {
    AND?: EventScalarWhereWithAggregatesInput | EventScalarWhereWithAggregatesInput[]
    OR?: EventScalarWhereWithAggregatesInput[]
    NOT?: EventScalarWhereWithAggregatesInput | EventScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Event"> | number
    networkId?: IntWithAggregatesFilter<"Event"> | number
    blockNumber?: BigIntWithAggregatesFilter<"Event"> | bigint | number
    txHash?: StringWithAggregatesFilter<"Event"> | string
    logIndex?: IntWithAggregatesFilter<"Event"> | number
    contractAddress?: StringWithAggregatesFilter<"Event"> | string
    eventName?: StringWithAggregatesFilter<"Event"> | string
    eventSignature?: StringWithAggregatesFilter<"Event"> | string
    args?: JsonNullableWithAggregatesFilter<"Event">
    removed?: BoolWithAggregatesFilter<"Event"> | boolean
    timestamp?: DateTimeWithAggregatesFilter<"Event"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Event"> | Date | string
  }

  export type FunctionCallWhereInput = {
    AND?: FunctionCallWhereInput | FunctionCallWhereInput[]
    OR?: FunctionCallWhereInput[]
    NOT?: FunctionCallWhereInput | FunctionCallWhereInput[]
    id?: IntFilter<"FunctionCall"> | number
    networkId?: IntFilter<"FunctionCall"> | number
    blockNumber?: BigIntFilter<"FunctionCall"> | bigint | number
    txHash?: StringFilter<"FunctionCall"> | string
    contractAddress?: StringFilter<"FunctionCall"> | string
    methodName?: StringFilter<"FunctionCall"> | string
    methodSignature?: StringFilter<"FunctionCall"> | string
    args?: JsonNullableFilter<"FunctionCall">
    from?: StringFilter<"FunctionCall"> | string
    value?: StringFilter<"FunctionCall"> | string
    status?: BoolFilter<"FunctionCall"> | boolean
    gasUsed?: BigIntFilter<"FunctionCall"> | bigint | number
    timestamp?: DateTimeFilter<"FunctionCall"> | Date | string
    createdAt?: DateTimeFilter<"FunctionCall"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
    contract?: XOR<ContractScalarRelationFilter, ContractWhereInput>
  }

  export type FunctionCallOrderByWithRelationInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    txHash?: SortOrder
    contractAddress?: SortOrder
    methodName?: SortOrder
    methodSignature?: SortOrder
    args?: SortOrderInput | SortOrder
    from?: SortOrder
    value?: SortOrder
    status?: SortOrder
    gasUsed?: SortOrder
    timestamp?: SortOrder
    createdAt?: SortOrder
    network?: NetworkOrderByWithRelationInput
    contract?: ContractOrderByWithRelationInput
    _relevance?: FunctionCallOrderByRelevanceInput
  }

  export type FunctionCallWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    networkId_txHash?: FunctionCallNetworkIdTxHashCompoundUniqueInput
    AND?: FunctionCallWhereInput | FunctionCallWhereInput[]
    OR?: FunctionCallWhereInput[]
    NOT?: FunctionCallWhereInput | FunctionCallWhereInput[]
    networkId?: IntFilter<"FunctionCall"> | number
    blockNumber?: BigIntFilter<"FunctionCall"> | bigint | number
    txHash?: StringFilter<"FunctionCall"> | string
    contractAddress?: StringFilter<"FunctionCall"> | string
    methodName?: StringFilter<"FunctionCall"> | string
    methodSignature?: StringFilter<"FunctionCall"> | string
    args?: JsonNullableFilter<"FunctionCall">
    from?: StringFilter<"FunctionCall"> | string
    value?: StringFilter<"FunctionCall"> | string
    status?: BoolFilter<"FunctionCall"> | boolean
    gasUsed?: BigIntFilter<"FunctionCall"> | bigint | number
    timestamp?: DateTimeFilter<"FunctionCall"> | Date | string
    createdAt?: DateTimeFilter<"FunctionCall"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
    contract?: XOR<ContractScalarRelationFilter, ContractWhereInput>
  }, "id" | "networkId_txHash">

  export type FunctionCallOrderByWithAggregationInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    txHash?: SortOrder
    contractAddress?: SortOrder
    methodName?: SortOrder
    methodSignature?: SortOrder
    args?: SortOrderInput | SortOrder
    from?: SortOrder
    value?: SortOrder
    status?: SortOrder
    gasUsed?: SortOrder
    timestamp?: SortOrder
    createdAt?: SortOrder
    _count?: FunctionCallCountOrderByAggregateInput
    _avg?: FunctionCallAvgOrderByAggregateInput
    _max?: FunctionCallMaxOrderByAggregateInput
    _min?: FunctionCallMinOrderByAggregateInput
    _sum?: FunctionCallSumOrderByAggregateInput
  }

  export type FunctionCallScalarWhereWithAggregatesInput = {
    AND?: FunctionCallScalarWhereWithAggregatesInput | FunctionCallScalarWhereWithAggregatesInput[]
    OR?: FunctionCallScalarWhereWithAggregatesInput[]
    NOT?: FunctionCallScalarWhereWithAggregatesInput | FunctionCallScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"FunctionCall"> | number
    networkId?: IntWithAggregatesFilter<"FunctionCall"> | number
    blockNumber?: BigIntWithAggregatesFilter<"FunctionCall"> | bigint | number
    txHash?: StringWithAggregatesFilter<"FunctionCall"> | string
    contractAddress?: StringWithAggregatesFilter<"FunctionCall"> | string
    methodName?: StringWithAggregatesFilter<"FunctionCall"> | string
    methodSignature?: StringWithAggregatesFilter<"FunctionCall"> | string
    args?: JsonNullableWithAggregatesFilter<"FunctionCall">
    from?: StringWithAggregatesFilter<"FunctionCall"> | string
    value?: StringWithAggregatesFilter<"FunctionCall"> | string
    status?: BoolWithAggregatesFilter<"FunctionCall"> | boolean
    gasUsed?: BigIntWithAggregatesFilter<"FunctionCall"> | bigint | number
    timestamp?: DateTimeWithAggregatesFilter<"FunctionCall"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"FunctionCall"> | Date | string
  }

  export type CheckpointWhereInput = {
    AND?: CheckpointWhereInput | CheckpointWhereInput[]
    OR?: CheckpointWhereInput[]
    NOT?: CheckpointWhereInput | CheckpointWhereInput[]
    id?: IntFilter<"Checkpoint"> | number
    networkId?: IntFilter<"Checkpoint"> | number
    lastProcessedBlock?: BigIntFilter<"Checkpoint"> | bigint | number
    updatedAt?: DateTimeFilter<"Checkpoint"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
  }

  export type CheckpointOrderByWithRelationInput = {
    id?: SortOrder
    networkId?: SortOrder
    lastProcessedBlock?: SortOrder
    updatedAt?: SortOrder
    network?: NetworkOrderByWithRelationInput
  }

  export type CheckpointWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    networkId?: number
    AND?: CheckpointWhereInput | CheckpointWhereInput[]
    OR?: CheckpointWhereInput[]
    NOT?: CheckpointWhereInput | CheckpointWhereInput[]
    lastProcessedBlock?: BigIntFilter<"Checkpoint"> | bigint | number
    updatedAt?: DateTimeFilter<"Checkpoint"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
  }, "id" | "networkId">

  export type CheckpointOrderByWithAggregationInput = {
    id?: SortOrder
    networkId?: SortOrder
    lastProcessedBlock?: SortOrder
    updatedAt?: SortOrder
    _count?: CheckpointCountOrderByAggregateInput
    _avg?: CheckpointAvgOrderByAggregateInput
    _max?: CheckpointMaxOrderByAggregateInput
    _min?: CheckpointMinOrderByAggregateInput
    _sum?: CheckpointSumOrderByAggregateInput
  }

  export type CheckpointScalarWhereWithAggregatesInput = {
    AND?: CheckpointScalarWhereWithAggregatesInput | CheckpointScalarWhereWithAggregatesInput[]
    OR?: CheckpointScalarWhereWithAggregatesInput[]
    NOT?: CheckpointScalarWhereWithAggregatesInput | CheckpointScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Checkpoint"> | number
    networkId?: IntWithAggregatesFilter<"Checkpoint"> | number
    lastProcessedBlock?: BigIntWithAggregatesFilter<"Checkpoint"> | bigint | number
    updatedAt?: DateTimeWithAggregatesFilter<"Checkpoint"> | Date | string
  }

  export type AnomalyWhereInput = {
    AND?: AnomalyWhereInput | AnomalyWhereInput[]
    OR?: AnomalyWhereInput[]
    NOT?: AnomalyWhereInput | AnomalyWhereInput[]
    id?: IntFilter<"Anomaly"> | number
    networkId?: IntFilter<"Anomaly"> | number
    type?: StringFilter<"Anomaly"> | string
    key?: StringFilter<"Anomaly"> | string
    details?: JsonNullableFilter<"Anomaly">
    createdAt?: DateTimeFilter<"Anomaly"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
  }

  export type AnomalyOrderByWithRelationInput = {
    id?: SortOrder
    networkId?: SortOrder
    type?: SortOrder
    key?: SortOrder
    details?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    network?: NetworkOrderByWithRelationInput
    _relevance?: AnomalyOrderByRelevanceInput
  }

  export type AnomalyWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AnomalyWhereInput | AnomalyWhereInput[]
    OR?: AnomalyWhereInput[]
    NOT?: AnomalyWhereInput | AnomalyWhereInput[]
    networkId?: IntFilter<"Anomaly"> | number
    type?: StringFilter<"Anomaly"> | string
    key?: StringFilter<"Anomaly"> | string
    details?: JsonNullableFilter<"Anomaly">
    createdAt?: DateTimeFilter<"Anomaly"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
  }, "id">

  export type AnomalyOrderByWithAggregationInput = {
    id?: SortOrder
    networkId?: SortOrder
    type?: SortOrder
    key?: SortOrder
    details?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AnomalyCountOrderByAggregateInput
    _avg?: AnomalyAvgOrderByAggregateInput
    _max?: AnomalyMaxOrderByAggregateInput
    _min?: AnomalyMinOrderByAggregateInput
    _sum?: AnomalySumOrderByAggregateInput
  }

  export type AnomalyScalarWhereWithAggregatesInput = {
    AND?: AnomalyScalarWhereWithAggregatesInput | AnomalyScalarWhereWithAggregatesInput[]
    OR?: AnomalyScalarWhereWithAggregatesInput[]
    NOT?: AnomalyScalarWhereWithAggregatesInput | AnomalyScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Anomaly"> | number
    networkId?: IntWithAggregatesFilter<"Anomaly"> | number
    type?: StringWithAggregatesFilter<"Anomaly"> | string
    key?: StringWithAggregatesFilter<"Anomaly"> | string
    details?: JsonNullableWithAggregatesFilter<"Anomaly">
    createdAt?: DateTimeWithAggregatesFilter<"Anomaly"> | Date | string
  }

  export type NetworkStatsWhereInput = {
    AND?: NetworkStatsWhereInput | NetworkStatsWhereInput[]
    OR?: NetworkStatsWhereInput[]
    NOT?: NetworkStatsWhereInput | NetworkStatsWhereInput[]
    id?: IntFilter<"NetworkStats"> | number
    networkId?: IntFilter<"NetworkStats"> | number
    date?: DateTimeFilter<"NetworkStats"> | Date | string
    totalBlocks?: BigIntFilter<"NetworkStats"> | bigint | number
    totalEvents?: BigIntFilter<"NetworkStats"> | bigint | number
    totalTxs?: BigIntFilter<"NetworkStats"> | bigint | number
    avgBlockTime?: FloatFilter<"NetworkStats"> | number
    peakTps?: FloatFilter<"NetworkStats"> | number
    createdAt?: DateTimeFilter<"NetworkStats"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
  }

  export type NetworkStatsOrderByWithRelationInput = {
    id?: SortOrder
    networkId?: SortOrder
    date?: SortOrder
    totalBlocks?: SortOrder
    totalEvents?: SortOrder
    totalTxs?: SortOrder
    avgBlockTime?: SortOrder
    peakTps?: SortOrder
    createdAt?: SortOrder
    network?: NetworkOrderByWithRelationInput
  }

  export type NetworkStatsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    networkId_date?: NetworkStatsNetworkIdDateCompoundUniqueInput
    AND?: NetworkStatsWhereInput | NetworkStatsWhereInput[]
    OR?: NetworkStatsWhereInput[]
    NOT?: NetworkStatsWhereInput | NetworkStatsWhereInput[]
    networkId?: IntFilter<"NetworkStats"> | number
    date?: DateTimeFilter<"NetworkStats"> | Date | string
    totalBlocks?: BigIntFilter<"NetworkStats"> | bigint | number
    totalEvents?: BigIntFilter<"NetworkStats"> | bigint | number
    totalTxs?: BigIntFilter<"NetworkStats"> | bigint | number
    avgBlockTime?: FloatFilter<"NetworkStats"> | number
    peakTps?: FloatFilter<"NetworkStats"> | number
    createdAt?: DateTimeFilter<"NetworkStats"> | Date | string
    network?: XOR<NetworkScalarRelationFilter, NetworkWhereInput>
  }, "id" | "networkId_date">

  export type NetworkStatsOrderByWithAggregationInput = {
    id?: SortOrder
    networkId?: SortOrder
    date?: SortOrder
    totalBlocks?: SortOrder
    totalEvents?: SortOrder
    totalTxs?: SortOrder
    avgBlockTime?: SortOrder
    peakTps?: SortOrder
    createdAt?: SortOrder
    _count?: NetworkStatsCountOrderByAggregateInput
    _avg?: NetworkStatsAvgOrderByAggregateInput
    _max?: NetworkStatsMaxOrderByAggregateInput
    _min?: NetworkStatsMinOrderByAggregateInput
    _sum?: NetworkStatsSumOrderByAggregateInput
  }

  export type NetworkStatsScalarWhereWithAggregatesInput = {
    AND?: NetworkStatsScalarWhereWithAggregatesInput | NetworkStatsScalarWhereWithAggregatesInput[]
    OR?: NetworkStatsScalarWhereWithAggregatesInput[]
    NOT?: NetworkStatsScalarWhereWithAggregatesInput | NetworkStatsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"NetworkStats"> | number
    networkId?: IntWithAggregatesFilter<"NetworkStats"> | number
    date?: DateTimeWithAggregatesFilter<"NetworkStats"> | Date | string
    totalBlocks?: BigIntWithAggregatesFilter<"NetworkStats"> | bigint | number
    totalEvents?: BigIntWithAggregatesFilter<"NetworkStats"> | bigint | number
    totalTxs?: BigIntWithAggregatesFilter<"NetworkStats"> | bigint | number
    avgBlockTime?: FloatWithAggregatesFilter<"NetworkStats"> | number
    peakTps?: FloatWithAggregatesFilter<"NetworkStats"> | number
    createdAt?: DateTimeWithAggregatesFilter<"NetworkStats"> | Date | string
  }

  export type NetworkCreateInput = {
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractCreateNestedManyWithoutNetworkInput
    blocks?: BlockCreateNestedManyWithoutNetworkInput
    events?: EventCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsCreateNestedManyWithoutNetworkInput
  }

  export type NetworkUncheckedCreateInput = {
    id?: number
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractUncheckedCreateNestedManyWithoutNetworkInput
    blocks?: BlockUncheckedCreateNestedManyWithoutNetworkInput
    events?: EventUncheckedCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallUncheckedCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointUncheckedCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyUncheckedCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsUncheckedCreateNestedManyWithoutNetworkInput
  }

  export type NetworkUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUpdateManyWithoutNetworkNestedInput
    events?: EventUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUncheckedUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUncheckedUpdateManyWithoutNetworkNestedInput
    events?: EventUncheckedUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUncheckedUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUncheckedUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUncheckedUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUncheckedUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkCreateManyInput = {
    id?: number
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type NetworkUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NetworkUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContractCreateInput = {
    address: string
    name: string
    abiVersion: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    network: NetworkCreateNestedOneWithoutContractsInput
    events?: EventCreateNestedManyWithoutContractInput
    functionCalls?: FunctionCallCreateNestedManyWithoutContractInput
  }

  export type ContractUncheckedCreateInput = {
    id?: number
    networkId: number
    address: string
    name: string
    abiVersion: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: EventUncheckedCreateNestedManyWithoutContractInput
    functionCalls?: FunctionCallUncheckedCreateNestedManyWithoutContractInput
  }

  export type ContractUpdateInput = {
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutContractsNestedInput
    events?: EventUpdateManyWithoutContractNestedInput
    functionCalls?: FunctionCallUpdateManyWithoutContractNestedInput
  }

  export type ContractUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: EventUncheckedUpdateManyWithoutContractNestedInput
    functionCalls?: FunctionCallUncheckedUpdateManyWithoutContractNestedInput
  }

  export type ContractCreateManyInput = {
    id?: number
    networkId: number
    address: string
    name: string
    abiVersion: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type ContractUpdateManyMutationInput = {
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type ContractUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlockCreateInput = {
    blockNumber: bigint | number
    blockHash: string
    parentHash: string
    timestamp: Date | string
    finalized?: boolean
    gasUsed?: bigint | number | null
    gasLimit?: bigint | number | null
    size?: number | null
    txCount?: number | null
    createdAt?: Date | string
    network: NetworkCreateNestedOneWithoutBlocksInput
  }

  export type BlockUncheckedCreateInput = {
    id?: number
    networkId: number
    blockNumber: bigint | number
    blockHash: string
    parentHash: string
    timestamp: Date | string
    finalized?: boolean
    gasUsed?: bigint | number | null
    gasLimit?: bigint | number | null
    size?: number | null
    txCount?: number | null
    createdAt?: Date | string
  }

  export type BlockUpdateInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    blockHash?: StringFieldUpdateOperationsInput | string
    parentHash?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    finalized?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    gasLimit?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    size?: NullableIntFieldUpdateOperationsInput | number | null
    txCount?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutBlocksNestedInput
  }

  export type BlockUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    blockHash?: StringFieldUpdateOperationsInput | string
    parentHash?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    finalized?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    gasLimit?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    size?: NullableIntFieldUpdateOperationsInput | number | null
    txCount?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlockCreateManyInput = {
    id?: number
    networkId: number
    blockNumber: bigint | number
    blockHash: string
    parentHash: string
    timestamp: Date | string
    finalized?: boolean
    gasUsed?: bigint | number | null
    gasLimit?: bigint | number | null
    size?: number | null
    txCount?: number | null
    createdAt?: Date | string
  }

  export type BlockUpdateManyMutationInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    blockHash?: StringFieldUpdateOperationsInput | string
    parentHash?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    finalized?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    gasLimit?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    size?: NullableIntFieldUpdateOperationsInput | number | null
    txCount?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlockUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    blockHash?: StringFieldUpdateOperationsInput | string
    parentHash?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    finalized?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    gasLimit?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    size?: NullableIntFieldUpdateOperationsInput | number | null
    txCount?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventCreateInput = {
    blockNumber: bigint | number
    txHash: string
    logIndex: number
    eventName: string
    eventSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: boolean
    timestamp: Date | string
    createdAt?: Date | string
    network: NetworkCreateNestedOneWithoutEventsInput
    contract: ContractCreateNestedOneWithoutEventsInput
  }

  export type EventUncheckedCreateInput = {
    id?: number
    networkId: number
    blockNumber: bigint | number
    txHash: string
    logIndex: number
    contractAddress: string
    eventName: string
    eventSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: boolean
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type EventUpdateInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    logIndex?: IntFieldUpdateOperationsInput | number
    eventName?: StringFieldUpdateOperationsInput | string
    eventSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: BoolFieldUpdateOperationsInput | boolean
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutEventsNestedInput
    contract?: ContractUpdateOneRequiredWithoutEventsNestedInput
  }

  export type EventUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    logIndex?: IntFieldUpdateOperationsInput | number
    contractAddress?: StringFieldUpdateOperationsInput | string
    eventName?: StringFieldUpdateOperationsInput | string
    eventSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: BoolFieldUpdateOperationsInput | boolean
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventCreateManyInput = {
    id?: number
    networkId: number
    blockNumber: bigint | number
    txHash: string
    logIndex: number
    contractAddress: string
    eventName: string
    eventSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: boolean
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type EventUpdateManyMutationInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    logIndex?: IntFieldUpdateOperationsInput | number
    eventName?: StringFieldUpdateOperationsInput | string
    eventSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: BoolFieldUpdateOperationsInput | boolean
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    logIndex?: IntFieldUpdateOperationsInput | number
    contractAddress?: StringFieldUpdateOperationsInput | string
    eventName?: StringFieldUpdateOperationsInput | string
    eventSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: BoolFieldUpdateOperationsInput | boolean
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FunctionCallCreateInput = {
    blockNumber: bigint | number
    txHash: string
    methodName: string
    methodSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    from: string
    value: string
    status: boolean
    gasUsed: bigint | number
    timestamp: Date | string
    createdAt?: Date | string
    network: NetworkCreateNestedOneWithoutFunctionCallsInput
    contract: ContractCreateNestedOneWithoutFunctionCallsInput
  }

  export type FunctionCallUncheckedCreateInput = {
    id?: number
    networkId: number
    blockNumber: bigint | number
    txHash: string
    contractAddress: string
    methodName: string
    methodSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    from: string
    value: string
    status: boolean
    gasUsed: bigint | number
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type FunctionCallUpdateInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    methodName?: StringFieldUpdateOperationsInput | string
    methodSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    from?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    status?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutFunctionCallsNestedInput
    contract?: ContractUpdateOneRequiredWithoutFunctionCallsNestedInput
  }

  export type FunctionCallUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    contractAddress?: StringFieldUpdateOperationsInput | string
    methodName?: StringFieldUpdateOperationsInput | string
    methodSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    from?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    status?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FunctionCallCreateManyInput = {
    id?: number
    networkId: number
    blockNumber: bigint | number
    txHash: string
    contractAddress: string
    methodName: string
    methodSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    from: string
    value: string
    status: boolean
    gasUsed: bigint | number
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type FunctionCallUpdateManyMutationInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    methodName?: StringFieldUpdateOperationsInput | string
    methodSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    from?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    status?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FunctionCallUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    contractAddress?: StringFieldUpdateOperationsInput | string
    methodName?: StringFieldUpdateOperationsInput | string
    methodSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    from?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    status?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CheckpointCreateInput = {
    lastProcessedBlock: bigint | number
    updatedAt?: Date | string
    network: NetworkCreateNestedOneWithoutCheckpointsInput
  }

  export type CheckpointUncheckedCreateInput = {
    id?: number
    networkId: number
    lastProcessedBlock: bigint | number
    updatedAt?: Date | string
  }

  export type CheckpointUpdateInput = {
    lastProcessedBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutCheckpointsNestedInput
  }

  export type CheckpointUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    lastProcessedBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CheckpointCreateManyInput = {
    id?: number
    networkId: number
    lastProcessedBlock: bigint | number
    updatedAt?: Date | string
  }

  export type CheckpointUpdateManyMutationInput = {
    lastProcessedBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CheckpointUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    lastProcessedBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnomalyCreateInput = {
    type: string
    key: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    network: NetworkCreateNestedOneWithoutAnomaliesInput
  }

  export type AnomalyUncheckedCreateInput = {
    id?: number
    networkId: number
    type: string
    key: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AnomalyUpdateInput = {
    type?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutAnomaliesNestedInput
  }

  export type AnomalyUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnomalyCreateManyInput = {
    id?: number
    networkId: number
    type: string
    key: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AnomalyUpdateManyMutationInput = {
    type?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnomalyUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NetworkStatsCreateInput = {
    date: Date | string
    totalBlocks?: bigint | number
    totalEvents?: bigint | number
    totalTxs?: bigint | number
    avgBlockTime?: number
    peakTps?: number
    createdAt?: Date | string
    network: NetworkCreateNestedOneWithoutNetworkStatsInput
  }

  export type NetworkStatsUncheckedCreateInput = {
    id?: number
    networkId: number
    date: Date | string
    totalBlocks?: bigint | number
    totalEvents?: bigint | number
    totalTxs?: bigint | number
    avgBlockTime?: number
    peakTps?: number
    createdAt?: Date | string
  }

  export type NetworkStatsUpdateInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBlocks?: BigIntFieldUpdateOperationsInput | bigint | number
    totalEvents?: BigIntFieldUpdateOperationsInput | bigint | number
    totalTxs?: BigIntFieldUpdateOperationsInput | bigint | number
    avgBlockTime?: FloatFieldUpdateOperationsInput | number
    peakTps?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutNetworkStatsNestedInput
  }

  export type NetworkStatsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBlocks?: BigIntFieldUpdateOperationsInput | bigint | number
    totalEvents?: BigIntFieldUpdateOperationsInput | bigint | number
    totalTxs?: BigIntFieldUpdateOperationsInput | bigint | number
    avgBlockTime?: FloatFieldUpdateOperationsInput | number
    peakTps?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NetworkStatsCreateManyInput = {
    id?: number
    networkId: number
    date: Date | string
    totalBlocks?: bigint | number
    totalEvents?: bigint | number
    totalTxs?: bigint | number
    avgBlockTime?: number
    peakTps?: number
    createdAt?: Date | string
  }

  export type NetworkStatsUpdateManyMutationInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBlocks?: BigIntFieldUpdateOperationsInput | bigint | number
    totalEvents?: BigIntFieldUpdateOperationsInput | bigint | number
    totalTxs?: BigIntFieldUpdateOperationsInput | bigint | number
    avgBlockTime?: FloatFieldUpdateOperationsInput | number
    peakTps?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NetworkStatsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBlocks?: BigIntFieldUpdateOperationsInput | bigint | number
    totalEvents?: BigIntFieldUpdateOperationsInput | bigint | number
    totalTxs?: BigIntFieldUpdateOperationsInput | bigint | number
    avgBlockTime?: FloatFieldUpdateOperationsInput | number
    peakTps?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type ContractListRelationFilter = {
    every?: ContractWhereInput
    some?: ContractWhereInput
    none?: ContractWhereInput
  }

  export type BlockListRelationFilter = {
    every?: BlockWhereInput
    some?: BlockWhereInput
    none?: BlockWhereInput
  }

  export type EventListRelationFilter = {
    every?: EventWhereInput
    some?: EventWhereInput
    none?: EventWhereInput
  }

  export type FunctionCallListRelationFilter = {
    every?: FunctionCallWhereInput
    some?: FunctionCallWhereInput
    none?: FunctionCallWhereInput
  }

  export type CheckpointListRelationFilter = {
    every?: CheckpointWhereInput
    some?: CheckpointWhereInput
    none?: CheckpointWhereInput
  }

  export type AnomalyListRelationFilter = {
    every?: AnomalyWhereInput
    some?: AnomalyWhereInput
    none?: AnomalyWhereInput
  }

  export type NetworkStatsListRelationFilter = {
    every?: NetworkStatsWhereInput
    some?: NetworkStatsWhereInput
    none?: NetworkStatsWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type ContractOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type BlockOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type EventOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type FunctionCallOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CheckpointOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AnomalyOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type NetworkStatsOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type NetworkOrderByRelevanceInput = {
    fields: NetworkOrderByRelevanceFieldEnum | NetworkOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type NetworkCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    chainId?: SortOrder
    displayName?: SortOrder
    rpcUrls?: SortOrder
    wsUrls?: SortOrder
    startBlock?: SortOrder
    confirmations?: SortOrder
    scanBlockSpan?: SortOrder
    parallelRequests?: SortOrder
    isActive?: SortOrder
    lastBlock?: SortOrder
    lastUpdated?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type NetworkAvgOrderByAggregateInput = {
    id?: SortOrder
    chainId?: SortOrder
    startBlock?: SortOrder
    confirmations?: SortOrder
    scanBlockSpan?: SortOrder
    parallelRequests?: SortOrder
    lastBlock?: SortOrder
  }

  export type NetworkMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    chainId?: SortOrder
    displayName?: SortOrder
    startBlock?: SortOrder
    confirmations?: SortOrder
    scanBlockSpan?: SortOrder
    parallelRequests?: SortOrder
    isActive?: SortOrder
    lastBlock?: SortOrder
    lastUpdated?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type NetworkMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    chainId?: SortOrder
    displayName?: SortOrder
    startBlock?: SortOrder
    confirmations?: SortOrder
    scanBlockSpan?: SortOrder
    parallelRequests?: SortOrder
    isActive?: SortOrder
    lastBlock?: SortOrder
    lastUpdated?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type NetworkSumOrderByAggregateInput = {
    id?: SortOrder
    chainId?: SortOrder
    startBlock?: SortOrder
    confirmations?: SortOrder
    scanBlockSpan?: SortOrder
    parallelRequests?: SortOrder
    lastBlock?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NetworkScalarRelationFilter = {
    is?: NetworkWhereInput
    isNot?: NetworkWhereInput
  }

  export type ContractOrderByRelevanceInput = {
    fields: ContractOrderByRelevanceFieldEnum | ContractOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type ContractNetworkIdAddressCompoundUniqueInput = {
    networkId: number
    address: string
  }

  export type ContractCountOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    address?: SortOrder
    name?: SortOrder
    abiVersion?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContractAvgOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
  }

  export type ContractMaxOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    address?: SortOrder
    name?: SortOrder
    abiVersion?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContractMinOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    address?: SortOrder
    name?: SortOrder
    abiVersion?: SortOrder
    isActive?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type ContractSumOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type BlockOrderByRelevanceInput = {
    fields: BlockOrderByRelevanceFieldEnum | BlockOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type BlockNetworkIdBlockNumberCompoundUniqueInput = {
    networkId: number
    blockNumber: bigint | number
  }

  export type BlockNetworkIdBlockHashCompoundUniqueInput = {
    networkId: number
    blockHash: string
  }

  export type BlockCountOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    blockHash?: SortOrder
    parentHash?: SortOrder
    timestamp?: SortOrder
    finalized?: SortOrder
    gasUsed?: SortOrder
    gasLimit?: SortOrder
    size?: SortOrder
    txCount?: SortOrder
    createdAt?: SortOrder
  }

  export type BlockAvgOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    gasUsed?: SortOrder
    gasLimit?: SortOrder
    size?: SortOrder
    txCount?: SortOrder
  }

  export type BlockMaxOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    blockHash?: SortOrder
    parentHash?: SortOrder
    timestamp?: SortOrder
    finalized?: SortOrder
    gasUsed?: SortOrder
    gasLimit?: SortOrder
    size?: SortOrder
    txCount?: SortOrder
    createdAt?: SortOrder
  }

  export type BlockMinOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    blockHash?: SortOrder
    parentHash?: SortOrder
    timestamp?: SortOrder
    finalized?: SortOrder
    gasUsed?: SortOrder
    gasLimit?: SortOrder
    size?: SortOrder
    txCount?: SortOrder
    createdAt?: SortOrder
  }

  export type BlockSumOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    gasUsed?: SortOrder
    gasLimit?: SortOrder
    size?: SortOrder
    txCount?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type ContractScalarRelationFilter = {
    is?: ContractWhereInput
    isNot?: ContractWhereInput
  }

  export type EventOrderByRelevanceInput = {
    fields: EventOrderByRelevanceFieldEnum | EventOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type EventNetworkIdTxHashLogIndexCompoundUniqueInput = {
    networkId: number
    txHash: string
    logIndex: number
  }

  export type EventCountOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    txHash?: SortOrder
    logIndex?: SortOrder
    contractAddress?: SortOrder
    eventName?: SortOrder
    eventSignature?: SortOrder
    args?: SortOrder
    removed?: SortOrder
    timestamp?: SortOrder
    createdAt?: SortOrder
  }

  export type EventAvgOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    logIndex?: SortOrder
  }

  export type EventMaxOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    txHash?: SortOrder
    logIndex?: SortOrder
    contractAddress?: SortOrder
    eventName?: SortOrder
    eventSignature?: SortOrder
    removed?: SortOrder
    timestamp?: SortOrder
    createdAt?: SortOrder
  }

  export type EventMinOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    txHash?: SortOrder
    logIndex?: SortOrder
    contractAddress?: SortOrder
    eventName?: SortOrder
    eventSignature?: SortOrder
    removed?: SortOrder
    timestamp?: SortOrder
    createdAt?: SortOrder
  }

  export type EventSumOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    logIndex?: SortOrder
  }

  export type FunctionCallOrderByRelevanceInput = {
    fields: FunctionCallOrderByRelevanceFieldEnum | FunctionCallOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type FunctionCallNetworkIdTxHashCompoundUniqueInput = {
    networkId: number
    txHash: string
  }

  export type FunctionCallCountOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    txHash?: SortOrder
    contractAddress?: SortOrder
    methodName?: SortOrder
    methodSignature?: SortOrder
    args?: SortOrder
    from?: SortOrder
    value?: SortOrder
    status?: SortOrder
    gasUsed?: SortOrder
    timestamp?: SortOrder
    createdAt?: SortOrder
  }

  export type FunctionCallAvgOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    gasUsed?: SortOrder
  }

  export type FunctionCallMaxOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    txHash?: SortOrder
    contractAddress?: SortOrder
    methodName?: SortOrder
    methodSignature?: SortOrder
    from?: SortOrder
    value?: SortOrder
    status?: SortOrder
    gasUsed?: SortOrder
    timestamp?: SortOrder
    createdAt?: SortOrder
  }

  export type FunctionCallMinOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    txHash?: SortOrder
    contractAddress?: SortOrder
    methodName?: SortOrder
    methodSignature?: SortOrder
    from?: SortOrder
    value?: SortOrder
    status?: SortOrder
    gasUsed?: SortOrder
    timestamp?: SortOrder
    createdAt?: SortOrder
  }

  export type FunctionCallSumOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    blockNumber?: SortOrder
    gasUsed?: SortOrder
  }

  export type CheckpointCountOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    lastProcessedBlock?: SortOrder
    updatedAt?: SortOrder
  }

  export type CheckpointAvgOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    lastProcessedBlock?: SortOrder
  }

  export type CheckpointMaxOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    lastProcessedBlock?: SortOrder
    updatedAt?: SortOrder
  }

  export type CheckpointMinOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    lastProcessedBlock?: SortOrder
    updatedAt?: SortOrder
  }

  export type CheckpointSumOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    lastProcessedBlock?: SortOrder
  }

  export type AnomalyOrderByRelevanceInput = {
    fields: AnomalyOrderByRelevanceFieldEnum | AnomalyOrderByRelevanceFieldEnum[]
    sort: SortOrder
    search: string
  }

  export type AnomalyCountOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    type?: SortOrder
    key?: SortOrder
    details?: SortOrder
    createdAt?: SortOrder
  }

  export type AnomalyAvgOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
  }

  export type AnomalyMaxOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    type?: SortOrder
    key?: SortOrder
    createdAt?: SortOrder
  }

  export type AnomalyMinOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    type?: SortOrder
    key?: SortOrder
    createdAt?: SortOrder
  }

  export type AnomalySumOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NetworkStatsNetworkIdDateCompoundUniqueInput = {
    networkId: number
    date: Date | string
  }

  export type NetworkStatsCountOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    date?: SortOrder
    totalBlocks?: SortOrder
    totalEvents?: SortOrder
    totalTxs?: SortOrder
    avgBlockTime?: SortOrder
    peakTps?: SortOrder
    createdAt?: SortOrder
  }

  export type NetworkStatsAvgOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    totalBlocks?: SortOrder
    totalEvents?: SortOrder
    totalTxs?: SortOrder
    avgBlockTime?: SortOrder
    peakTps?: SortOrder
  }

  export type NetworkStatsMaxOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    date?: SortOrder
    totalBlocks?: SortOrder
    totalEvents?: SortOrder
    totalTxs?: SortOrder
    avgBlockTime?: SortOrder
    peakTps?: SortOrder
    createdAt?: SortOrder
  }

  export type NetworkStatsMinOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    date?: SortOrder
    totalBlocks?: SortOrder
    totalEvents?: SortOrder
    totalTxs?: SortOrder
    avgBlockTime?: SortOrder
    peakTps?: SortOrder
    createdAt?: SortOrder
  }

  export type NetworkStatsSumOrderByAggregateInput = {
    id?: SortOrder
    networkId?: SortOrder
    totalBlocks?: SortOrder
    totalEvents?: SortOrder
    totalTxs?: SortOrder
    avgBlockTime?: SortOrder
    peakTps?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ContractCreateNestedManyWithoutNetworkInput = {
    create?: XOR<ContractCreateWithoutNetworkInput, ContractUncheckedCreateWithoutNetworkInput> | ContractCreateWithoutNetworkInput[] | ContractUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: ContractCreateOrConnectWithoutNetworkInput | ContractCreateOrConnectWithoutNetworkInput[]
    createMany?: ContractCreateManyNetworkInputEnvelope
    connect?: ContractWhereUniqueInput | ContractWhereUniqueInput[]
  }

  export type BlockCreateNestedManyWithoutNetworkInput = {
    create?: XOR<BlockCreateWithoutNetworkInput, BlockUncheckedCreateWithoutNetworkInput> | BlockCreateWithoutNetworkInput[] | BlockUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: BlockCreateOrConnectWithoutNetworkInput | BlockCreateOrConnectWithoutNetworkInput[]
    createMany?: BlockCreateManyNetworkInputEnvelope
    connect?: BlockWhereUniqueInput | BlockWhereUniqueInput[]
  }

  export type EventCreateNestedManyWithoutNetworkInput = {
    create?: XOR<EventCreateWithoutNetworkInput, EventUncheckedCreateWithoutNetworkInput> | EventCreateWithoutNetworkInput[] | EventUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: EventCreateOrConnectWithoutNetworkInput | EventCreateOrConnectWithoutNetworkInput[]
    createMany?: EventCreateManyNetworkInputEnvelope
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
  }

  export type FunctionCallCreateNestedManyWithoutNetworkInput = {
    create?: XOR<FunctionCallCreateWithoutNetworkInput, FunctionCallUncheckedCreateWithoutNetworkInput> | FunctionCallCreateWithoutNetworkInput[] | FunctionCallUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: FunctionCallCreateOrConnectWithoutNetworkInput | FunctionCallCreateOrConnectWithoutNetworkInput[]
    createMany?: FunctionCallCreateManyNetworkInputEnvelope
    connect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
  }

  export type CheckpointCreateNestedManyWithoutNetworkInput = {
    create?: XOR<CheckpointCreateWithoutNetworkInput, CheckpointUncheckedCreateWithoutNetworkInput> | CheckpointCreateWithoutNetworkInput[] | CheckpointUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: CheckpointCreateOrConnectWithoutNetworkInput | CheckpointCreateOrConnectWithoutNetworkInput[]
    createMany?: CheckpointCreateManyNetworkInputEnvelope
    connect?: CheckpointWhereUniqueInput | CheckpointWhereUniqueInput[]
  }

  export type AnomalyCreateNestedManyWithoutNetworkInput = {
    create?: XOR<AnomalyCreateWithoutNetworkInput, AnomalyUncheckedCreateWithoutNetworkInput> | AnomalyCreateWithoutNetworkInput[] | AnomalyUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: AnomalyCreateOrConnectWithoutNetworkInput | AnomalyCreateOrConnectWithoutNetworkInput[]
    createMany?: AnomalyCreateManyNetworkInputEnvelope
    connect?: AnomalyWhereUniqueInput | AnomalyWhereUniqueInput[]
  }

  export type NetworkStatsCreateNestedManyWithoutNetworkInput = {
    create?: XOR<NetworkStatsCreateWithoutNetworkInput, NetworkStatsUncheckedCreateWithoutNetworkInput> | NetworkStatsCreateWithoutNetworkInput[] | NetworkStatsUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: NetworkStatsCreateOrConnectWithoutNetworkInput | NetworkStatsCreateOrConnectWithoutNetworkInput[]
    createMany?: NetworkStatsCreateManyNetworkInputEnvelope
    connect?: NetworkStatsWhereUniqueInput | NetworkStatsWhereUniqueInput[]
  }

  export type ContractUncheckedCreateNestedManyWithoutNetworkInput = {
    create?: XOR<ContractCreateWithoutNetworkInput, ContractUncheckedCreateWithoutNetworkInput> | ContractCreateWithoutNetworkInput[] | ContractUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: ContractCreateOrConnectWithoutNetworkInput | ContractCreateOrConnectWithoutNetworkInput[]
    createMany?: ContractCreateManyNetworkInputEnvelope
    connect?: ContractWhereUniqueInput | ContractWhereUniqueInput[]
  }

  export type BlockUncheckedCreateNestedManyWithoutNetworkInput = {
    create?: XOR<BlockCreateWithoutNetworkInput, BlockUncheckedCreateWithoutNetworkInput> | BlockCreateWithoutNetworkInput[] | BlockUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: BlockCreateOrConnectWithoutNetworkInput | BlockCreateOrConnectWithoutNetworkInput[]
    createMany?: BlockCreateManyNetworkInputEnvelope
    connect?: BlockWhereUniqueInput | BlockWhereUniqueInput[]
  }

  export type EventUncheckedCreateNestedManyWithoutNetworkInput = {
    create?: XOR<EventCreateWithoutNetworkInput, EventUncheckedCreateWithoutNetworkInput> | EventCreateWithoutNetworkInput[] | EventUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: EventCreateOrConnectWithoutNetworkInput | EventCreateOrConnectWithoutNetworkInput[]
    createMany?: EventCreateManyNetworkInputEnvelope
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
  }

  export type FunctionCallUncheckedCreateNestedManyWithoutNetworkInput = {
    create?: XOR<FunctionCallCreateWithoutNetworkInput, FunctionCallUncheckedCreateWithoutNetworkInput> | FunctionCallCreateWithoutNetworkInput[] | FunctionCallUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: FunctionCallCreateOrConnectWithoutNetworkInput | FunctionCallCreateOrConnectWithoutNetworkInput[]
    createMany?: FunctionCallCreateManyNetworkInputEnvelope
    connect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
  }

  export type CheckpointUncheckedCreateNestedManyWithoutNetworkInput = {
    create?: XOR<CheckpointCreateWithoutNetworkInput, CheckpointUncheckedCreateWithoutNetworkInput> | CheckpointCreateWithoutNetworkInput[] | CheckpointUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: CheckpointCreateOrConnectWithoutNetworkInput | CheckpointCreateOrConnectWithoutNetworkInput[]
    createMany?: CheckpointCreateManyNetworkInputEnvelope
    connect?: CheckpointWhereUniqueInput | CheckpointWhereUniqueInput[]
  }

  export type AnomalyUncheckedCreateNestedManyWithoutNetworkInput = {
    create?: XOR<AnomalyCreateWithoutNetworkInput, AnomalyUncheckedCreateWithoutNetworkInput> | AnomalyCreateWithoutNetworkInput[] | AnomalyUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: AnomalyCreateOrConnectWithoutNetworkInput | AnomalyCreateOrConnectWithoutNetworkInput[]
    createMany?: AnomalyCreateManyNetworkInputEnvelope
    connect?: AnomalyWhereUniqueInput | AnomalyWhereUniqueInput[]
  }

  export type NetworkStatsUncheckedCreateNestedManyWithoutNetworkInput = {
    create?: XOR<NetworkStatsCreateWithoutNetworkInput, NetworkStatsUncheckedCreateWithoutNetworkInput> | NetworkStatsCreateWithoutNetworkInput[] | NetworkStatsUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: NetworkStatsCreateOrConnectWithoutNetworkInput | NetworkStatsCreateOrConnectWithoutNetworkInput[]
    createMany?: NetworkStatsCreateManyNetworkInputEnvelope
    connect?: NetworkStatsWhereUniqueInput | NetworkStatsWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type ContractUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<ContractCreateWithoutNetworkInput, ContractUncheckedCreateWithoutNetworkInput> | ContractCreateWithoutNetworkInput[] | ContractUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: ContractCreateOrConnectWithoutNetworkInput | ContractCreateOrConnectWithoutNetworkInput[]
    upsert?: ContractUpsertWithWhereUniqueWithoutNetworkInput | ContractUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: ContractCreateManyNetworkInputEnvelope
    set?: ContractWhereUniqueInput | ContractWhereUniqueInput[]
    disconnect?: ContractWhereUniqueInput | ContractWhereUniqueInput[]
    delete?: ContractWhereUniqueInput | ContractWhereUniqueInput[]
    connect?: ContractWhereUniqueInput | ContractWhereUniqueInput[]
    update?: ContractUpdateWithWhereUniqueWithoutNetworkInput | ContractUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: ContractUpdateManyWithWhereWithoutNetworkInput | ContractUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: ContractScalarWhereInput | ContractScalarWhereInput[]
  }

  export type BlockUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<BlockCreateWithoutNetworkInput, BlockUncheckedCreateWithoutNetworkInput> | BlockCreateWithoutNetworkInput[] | BlockUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: BlockCreateOrConnectWithoutNetworkInput | BlockCreateOrConnectWithoutNetworkInput[]
    upsert?: BlockUpsertWithWhereUniqueWithoutNetworkInput | BlockUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: BlockCreateManyNetworkInputEnvelope
    set?: BlockWhereUniqueInput | BlockWhereUniqueInput[]
    disconnect?: BlockWhereUniqueInput | BlockWhereUniqueInput[]
    delete?: BlockWhereUniqueInput | BlockWhereUniqueInput[]
    connect?: BlockWhereUniqueInput | BlockWhereUniqueInput[]
    update?: BlockUpdateWithWhereUniqueWithoutNetworkInput | BlockUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: BlockUpdateManyWithWhereWithoutNetworkInput | BlockUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: BlockScalarWhereInput | BlockScalarWhereInput[]
  }

  export type EventUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<EventCreateWithoutNetworkInput, EventUncheckedCreateWithoutNetworkInput> | EventCreateWithoutNetworkInput[] | EventUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: EventCreateOrConnectWithoutNetworkInput | EventCreateOrConnectWithoutNetworkInput[]
    upsert?: EventUpsertWithWhereUniqueWithoutNetworkInput | EventUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: EventCreateManyNetworkInputEnvelope
    set?: EventWhereUniqueInput | EventWhereUniqueInput[]
    disconnect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    delete?: EventWhereUniqueInput | EventWhereUniqueInput[]
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    update?: EventUpdateWithWhereUniqueWithoutNetworkInput | EventUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: EventUpdateManyWithWhereWithoutNetworkInput | EventUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: EventScalarWhereInput | EventScalarWhereInput[]
  }

  export type FunctionCallUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<FunctionCallCreateWithoutNetworkInput, FunctionCallUncheckedCreateWithoutNetworkInput> | FunctionCallCreateWithoutNetworkInput[] | FunctionCallUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: FunctionCallCreateOrConnectWithoutNetworkInput | FunctionCallCreateOrConnectWithoutNetworkInput[]
    upsert?: FunctionCallUpsertWithWhereUniqueWithoutNetworkInput | FunctionCallUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: FunctionCallCreateManyNetworkInputEnvelope
    set?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    disconnect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    delete?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    connect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    update?: FunctionCallUpdateWithWhereUniqueWithoutNetworkInput | FunctionCallUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: FunctionCallUpdateManyWithWhereWithoutNetworkInput | FunctionCallUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: FunctionCallScalarWhereInput | FunctionCallScalarWhereInput[]
  }

  export type CheckpointUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<CheckpointCreateWithoutNetworkInput, CheckpointUncheckedCreateWithoutNetworkInput> | CheckpointCreateWithoutNetworkInput[] | CheckpointUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: CheckpointCreateOrConnectWithoutNetworkInput | CheckpointCreateOrConnectWithoutNetworkInput[]
    upsert?: CheckpointUpsertWithWhereUniqueWithoutNetworkInput | CheckpointUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: CheckpointCreateManyNetworkInputEnvelope
    set?: CheckpointWhereUniqueInput | CheckpointWhereUniqueInput[]
    disconnect?: CheckpointWhereUniqueInput | CheckpointWhereUniqueInput[]
    delete?: CheckpointWhereUniqueInput | CheckpointWhereUniqueInput[]
    connect?: CheckpointWhereUniqueInput | CheckpointWhereUniqueInput[]
    update?: CheckpointUpdateWithWhereUniqueWithoutNetworkInput | CheckpointUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: CheckpointUpdateManyWithWhereWithoutNetworkInput | CheckpointUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: CheckpointScalarWhereInput | CheckpointScalarWhereInput[]
  }

  export type AnomalyUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<AnomalyCreateWithoutNetworkInput, AnomalyUncheckedCreateWithoutNetworkInput> | AnomalyCreateWithoutNetworkInput[] | AnomalyUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: AnomalyCreateOrConnectWithoutNetworkInput | AnomalyCreateOrConnectWithoutNetworkInput[]
    upsert?: AnomalyUpsertWithWhereUniqueWithoutNetworkInput | AnomalyUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: AnomalyCreateManyNetworkInputEnvelope
    set?: AnomalyWhereUniqueInput | AnomalyWhereUniqueInput[]
    disconnect?: AnomalyWhereUniqueInput | AnomalyWhereUniqueInput[]
    delete?: AnomalyWhereUniqueInput | AnomalyWhereUniqueInput[]
    connect?: AnomalyWhereUniqueInput | AnomalyWhereUniqueInput[]
    update?: AnomalyUpdateWithWhereUniqueWithoutNetworkInput | AnomalyUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: AnomalyUpdateManyWithWhereWithoutNetworkInput | AnomalyUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: AnomalyScalarWhereInput | AnomalyScalarWhereInput[]
  }

  export type NetworkStatsUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<NetworkStatsCreateWithoutNetworkInput, NetworkStatsUncheckedCreateWithoutNetworkInput> | NetworkStatsCreateWithoutNetworkInput[] | NetworkStatsUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: NetworkStatsCreateOrConnectWithoutNetworkInput | NetworkStatsCreateOrConnectWithoutNetworkInput[]
    upsert?: NetworkStatsUpsertWithWhereUniqueWithoutNetworkInput | NetworkStatsUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: NetworkStatsCreateManyNetworkInputEnvelope
    set?: NetworkStatsWhereUniqueInput | NetworkStatsWhereUniqueInput[]
    disconnect?: NetworkStatsWhereUniqueInput | NetworkStatsWhereUniqueInput[]
    delete?: NetworkStatsWhereUniqueInput | NetworkStatsWhereUniqueInput[]
    connect?: NetworkStatsWhereUniqueInput | NetworkStatsWhereUniqueInput[]
    update?: NetworkStatsUpdateWithWhereUniqueWithoutNetworkInput | NetworkStatsUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: NetworkStatsUpdateManyWithWhereWithoutNetworkInput | NetworkStatsUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: NetworkStatsScalarWhereInput | NetworkStatsScalarWhereInput[]
  }

  export type ContractUncheckedUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<ContractCreateWithoutNetworkInput, ContractUncheckedCreateWithoutNetworkInput> | ContractCreateWithoutNetworkInput[] | ContractUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: ContractCreateOrConnectWithoutNetworkInput | ContractCreateOrConnectWithoutNetworkInput[]
    upsert?: ContractUpsertWithWhereUniqueWithoutNetworkInput | ContractUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: ContractCreateManyNetworkInputEnvelope
    set?: ContractWhereUniqueInput | ContractWhereUniqueInput[]
    disconnect?: ContractWhereUniqueInput | ContractWhereUniqueInput[]
    delete?: ContractWhereUniqueInput | ContractWhereUniqueInput[]
    connect?: ContractWhereUniqueInput | ContractWhereUniqueInput[]
    update?: ContractUpdateWithWhereUniqueWithoutNetworkInput | ContractUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: ContractUpdateManyWithWhereWithoutNetworkInput | ContractUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: ContractScalarWhereInput | ContractScalarWhereInput[]
  }

  export type BlockUncheckedUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<BlockCreateWithoutNetworkInput, BlockUncheckedCreateWithoutNetworkInput> | BlockCreateWithoutNetworkInput[] | BlockUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: BlockCreateOrConnectWithoutNetworkInput | BlockCreateOrConnectWithoutNetworkInput[]
    upsert?: BlockUpsertWithWhereUniqueWithoutNetworkInput | BlockUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: BlockCreateManyNetworkInputEnvelope
    set?: BlockWhereUniqueInput | BlockWhereUniqueInput[]
    disconnect?: BlockWhereUniqueInput | BlockWhereUniqueInput[]
    delete?: BlockWhereUniqueInput | BlockWhereUniqueInput[]
    connect?: BlockWhereUniqueInput | BlockWhereUniqueInput[]
    update?: BlockUpdateWithWhereUniqueWithoutNetworkInput | BlockUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: BlockUpdateManyWithWhereWithoutNetworkInput | BlockUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: BlockScalarWhereInput | BlockScalarWhereInput[]
  }

  export type EventUncheckedUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<EventCreateWithoutNetworkInput, EventUncheckedCreateWithoutNetworkInput> | EventCreateWithoutNetworkInput[] | EventUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: EventCreateOrConnectWithoutNetworkInput | EventCreateOrConnectWithoutNetworkInput[]
    upsert?: EventUpsertWithWhereUniqueWithoutNetworkInput | EventUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: EventCreateManyNetworkInputEnvelope
    set?: EventWhereUniqueInput | EventWhereUniqueInput[]
    disconnect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    delete?: EventWhereUniqueInput | EventWhereUniqueInput[]
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    update?: EventUpdateWithWhereUniqueWithoutNetworkInput | EventUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: EventUpdateManyWithWhereWithoutNetworkInput | EventUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: EventScalarWhereInput | EventScalarWhereInput[]
  }

  export type FunctionCallUncheckedUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<FunctionCallCreateWithoutNetworkInput, FunctionCallUncheckedCreateWithoutNetworkInput> | FunctionCallCreateWithoutNetworkInput[] | FunctionCallUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: FunctionCallCreateOrConnectWithoutNetworkInput | FunctionCallCreateOrConnectWithoutNetworkInput[]
    upsert?: FunctionCallUpsertWithWhereUniqueWithoutNetworkInput | FunctionCallUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: FunctionCallCreateManyNetworkInputEnvelope
    set?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    disconnect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    delete?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    connect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    update?: FunctionCallUpdateWithWhereUniqueWithoutNetworkInput | FunctionCallUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: FunctionCallUpdateManyWithWhereWithoutNetworkInput | FunctionCallUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: FunctionCallScalarWhereInput | FunctionCallScalarWhereInput[]
  }

  export type CheckpointUncheckedUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<CheckpointCreateWithoutNetworkInput, CheckpointUncheckedCreateWithoutNetworkInput> | CheckpointCreateWithoutNetworkInput[] | CheckpointUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: CheckpointCreateOrConnectWithoutNetworkInput | CheckpointCreateOrConnectWithoutNetworkInput[]
    upsert?: CheckpointUpsertWithWhereUniqueWithoutNetworkInput | CheckpointUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: CheckpointCreateManyNetworkInputEnvelope
    set?: CheckpointWhereUniqueInput | CheckpointWhereUniqueInput[]
    disconnect?: CheckpointWhereUniqueInput | CheckpointWhereUniqueInput[]
    delete?: CheckpointWhereUniqueInput | CheckpointWhereUniqueInput[]
    connect?: CheckpointWhereUniqueInput | CheckpointWhereUniqueInput[]
    update?: CheckpointUpdateWithWhereUniqueWithoutNetworkInput | CheckpointUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: CheckpointUpdateManyWithWhereWithoutNetworkInput | CheckpointUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: CheckpointScalarWhereInput | CheckpointScalarWhereInput[]
  }

  export type AnomalyUncheckedUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<AnomalyCreateWithoutNetworkInput, AnomalyUncheckedCreateWithoutNetworkInput> | AnomalyCreateWithoutNetworkInput[] | AnomalyUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: AnomalyCreateOrConnectWithoutNetworkInput | AnomalyCreateOrConnectWithoutNetworkInput[]
    upsert?: AnomalyUpsertWithWhereUniqueWithoutNetworkInput | AnomalyUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: AnomalyCreateManyNetworkInputEnvelope
    set?: AnomalyWhereUniqueInput | AnomalyWhereUniqueInput[]
    disconnect?: AnomalyWhereUniqueInput | AnomalyWhereUniqueInput[]
    delete?: AnomalyWhereUniqueInput | AnomalyWhereUniqueInput[]
    connect?: AnomalyWhereUniqueInput | AnomalyWhereUniqueInput[]
    update?: AnomalyUpdateWithWhereUniqueWithoutNetworkInput | AnomalyUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: AnomalyUpdateManyWithWhereWithoutNetworkInput | AnomalyUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: AnomalyScalarWhereInput | AnomalyScalarWhereInput[]
  }

  export type NetworkStatsUncheckedUpdateManyWithoutNetworkNestedInput = {
    create?: XOR<NetworkStatsCreateWithoutNetworkInput, NetworkStatsUncheckedCreateWithoutNetworkInput> | NetworkStatsCreateWithoutNetworkInput[] | NetworkStatsUncheckedCreateWithoutNetworkInput[]
    connectOrCreate?: NetworkStatsCreateOrConnectWithoutNetworkInput | NetworkStatsCreateOrConnectWithoutNetworkInput[]
    upsert?: NetworkStatsUpsertWithWhereUniqueWithoutNetworkInput | NetworkStatsUpsertWithWhereUniqueWithoutNetworkInput[]
    createMany?: NetworkStatsCreateManyNetworkInputEnvelope
    set?: NetworkStatsWhereUniqueInput | NetworkStatsWhereUniqueInput[]
    disconnect?: NetworkStatsWhereUniqueInput | NetworkStatsWhereUniqueInput[]
    delete?: NetworkStatsWhereUniqueInput | NetworkStatsWhereUniqueInput[]
    connect?: NetworkStatsWhereUniqueInput | NetworkStatsWhereUniqueInput[]
    update?: NetworkStatsUpdateWithWhereUniqueWithoutNetworkInput | NetworkStatsUpdateWithWhereUniqueWithoutNetworkInput[]
    updateMany?: NetworkStatsUpdateManyWithWhereWithoutNetworkInput | NetworkStatsUpdateManyWithWhereWithoutNetworkInput[]
    deleteMany?: NetworkStatsScalarWhereInput | NetworkStatsScalarWhereInput[]
  }

  export type NetworkCreateNestedOneWithoutContractsInput = {
    create?: XOR<NetworkCreateWithoutContractsInput, NetworkUncheckedCreateWithoutContractsInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutContractsInput
    connect?: NetworkWhereUniqueInput
  }

  export type EventCreateNestedManyWithoutContractInput = {
    create?: XOR<EventCreateWithoutContractInput, EventUncheckedCreateWithoutContractInput> | EventCreateWithoutContractInput[] | EventUncheckedCreateWithoutContractInput[]
    connectOrCreate?: EventCreateOrConnectWithoutContractInput | EventCreateOrConnectWithoutContractInput[]
    createMany?: EventCreateManyContractInputEnvelope
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
  }

  export type FunctionCallCreateNestedManyWithoutContractInput = {
    create?: XOR<FunctionCallCreateWithoutContractInput, FunctionCallUncheckedCreateWithoutContractInput> | FunctionCallCreateWithoutContractInput[] | FunctionCallUncheckedCreateWithoutContractInput[]
    connectOrCreate?: FunctionCallCreateOrConnectWithoutContractInput | FunctionCallCreateOrConnectWithoutContractInput[]
    createMany?: FunctionCallCreateManyContractInputEnvelope
    connect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
  }

  export type EventUncheckedCreateNestedManyWithoutContractInput = {
    create?: XOR<EventCreateWithoutContractInput, EventUncheckedCreateWithoutContractInput> | EventCreateWithoutContractInput[] | EventUncheckedCreateWithoutContractInput[]
    connectOrCreate?: EventCreateOrConnectWithoutContractInput | EventCreateOrConnectWithoutContractInput[]
    createMany?: EventCreateManyContractInputEnvelope
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
  }

  export type FunctionCallUncheckedCreateNestedManyWithoutContractInput = {
    create?: XOR<FunctionCallCreateWithoutContractInput, FunctionCallUncheckedCreateWithoutContractInput> | FunctionCallCreateWithoutContractInput[] | FunctionCallUncheckedCreateWithoutContractInput[]
    connectOrCreate?: FunctionCallCreateOrConnectWithoutContractInput | FunctionCallCreateOrConnectWithoutContractInput[]
    createMany?: FunctionCallCreateManyContractInputEnvelope
    connect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
  }

  export type NetworkUpdateOneRequiredWithoutContractsNestedInput = {
    create?: XOR<NetworkCreateWithoutContractsInput, NetworkUncheckedCreateWithoutContractsInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutContractsInput
    upsert?: NetworkUpsertWithoutContractsInput
    connect?: NetworkWhereUniqueInput
    update?: XOR<XOR<NetworkUpdateToOneWithWhereWithoutContractsInput, NetworkUpdateWithoutContractsInput>, NetworkUncheckedUpdateWithoutContractsInput>
  }

  export type EventUpdateManyWithoutContractNestedInput = {
    create?: XOR<EventCreateWithoutContractInput, EventUncheckedCreateWithoutContractInput> | EventCreateWithoutContractInput[] | EventUncheckedCreateWithoutContractInput[]
    connectOrCreate?: EventCreateOrConnectWithoutContractInput | EventCreateOrConnectWithoutContractInput[]
    upsert?: EventUpsertWithWhereUniqueWithoutContractInput | EventUpsertWithWhereUniqueWithoutContractInput[]
    createMany?: EventCreateManyContractInputEnvelope
    set?: EventWhereUniqueInput | EventWhereUniqueInput[]
    disconnect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    delete?: EventWhereUniqueInput | EventWhereUniqueInput[]
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    update?: EventUpdateWithWhereUniqueWithoutContractInput | EventUpdateWithWhereUniqueWithoutContractInput[]
    updateMany?: EventUpdateManyWithWhereWithoutContractInput | EventUpdateManyWithWhereWithoutContractInput[]
    deleteMany?: EventScalarWhereInput | EventScalarWhereInput[]
  }

  export type FunctionCallUpdateManyWithoutContractNestedInput = {
    create?: XOR<FunctionCallCreateWithoutContractInput, FunctionCallUncheckedCreateWithoutContractInput> | FunctionCallCreateWithoutContractInput[] | FunctionCallUncheckedCreateWithoutContractInput[]
    connectOrCreate?: FunctionCallCreateOrConnectWithoutContractInput | FunctionCallCreateOrConnectWithoutContractInput[]
    upsert?: FunctionCallUpsertWithWhereUniqueWithoutContractInput | FunctionCallUpsertWithWhereUniqueWithoutContractInput[]
    createMany?: FunctionCallCreateManyContractInputEnvelope
    set?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    disconnect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    delete?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    connect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    update?: FunctionCallUpdateWithWhereUniqueWithoutContractInput | FunctionCallUpdateWithWhereUniqueWithoutContractInput[]
    updateMany?: FunctionCallUpdateManyWithWhereWithoutContractInput | FunctionCallUpdateManyWithWhereWithoutContractInput[]
    deleteMany?: FunctionCallScalarWhereInput | FunctionCallScalarWhereInput[]
  }

  export type EventUncheckedUpdateManyWithoutContractNestedInput = {
    create?: XOR<EventCreateWithoutContractInput, EventUncheckedCreateWithoutContractInput> | EventCreateWithoutContractInput[] | EventUncheckedCreateWithoutContractInput[]
    connectOrCreate?: EventCreateOrConnectWithoutContractInput | EventCreateOrConnectWithoutContractInput[]
    upsert?: EventUpsertWithWhereUniqueWithoutContractInput | EventUpsertWithWhereUniqueWithoutContractInput[]
    createMany?: EventCreateManyContractInputEnvelope
    set?: EventWhereUniqueInput | EventWhereUniqueInput[]
    disconnect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    delete?: EventWhereUniqueInput | EventWhereUniqueInput[]
    connect?: EventWhereUniqueInput | EventWhereUniqueInput[]
    update?: EventUpdateWithWhereUniqueWithoutContractInput | EventUpdateWithWhereUniqueWithoutContractInput[]
    updateMany?: EventUpdateManyWithWhereWithoutContractInput | EventUpdateManyWithWhereWithoutContractInput[]
    deleteMany?: EventScalarWhereInput | EventScalarWhereInput[]
  }

  export type FunctionCallUncheckedUpdateManyWithoutContractNestedInput = {
    create?: XOR<FunctionCallCreateWithoutContractInput, FunctionCallUncheckedCreateWithoutContractInput> | FunctionCallCreateWithoutContractInput[] | FunctionCallUncheckedCreateWithoutContractInput[]
    connectOrCreate?: FunctionCallCreateOrConnectWithoutContractInput | FunctionCallCreateOrConnectWithoutContractInput[]
    upsert?: FunctionCallUpsertWithWhereUniqueWithoutContractInput | FunctionCallUpsertWithWhereUniqueWithoutContractInput[]
    createMany?: FunctionCallCreateManyContractInputEnvelope
    set?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    disconnect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    delete?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    connect?: FunctionCallWhereUniqueInput | FunctionCallWhereUniqueInput[]
    update?: FunctionCallUpdateWithWhereUniqueWithoutContractInput | FunctionCallUpdateWithWhereUniqueWithoutContractInput[]
    updateMany?: FunctionCallUpdateManyWithWhereWithoutContractInput | FunctionCallUpdateManyWithWhereWithoutContractInput[]
    deleteMany?: FunctionCallScalarWhereInput | FunctionCallScalarWhereInput[]
  }

  export type NetworkCreateNestedOneWithoutBlocksInput = {
    create?: XOR<NetworkCreateWithoutBlocksInput, NetworkUncheckedCreateWithoutBlocksInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutBlocksInput
    connect?: NetworkWhereUniqueInput
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NetworkUpdateOneRequiredWithoutBlocksNestedInput = {
    create?: XOR<NetworkCreateWithoutBlocksInput, NetworkUncheckedCreateWithoutBlocksInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutBlocksInput
    upsert?: NetworkUpsertWithoutBlocksInput
    connect?: NetworkWhereUniqueInput
    update?: XOR<XOR<NetworkUpdateToOneWithWhereWithoutBlocksInput, NetworkUpdateWithoutBlocksInput>, NetworkUncheckedUpdateWithoutBlocksInput>
  }

  export type NetworkCreateNestedOneWithoutEventsInput = {
    create?: XOR<NetworkCreateWithoutEventsInput, NetworkUncheckedCreateWithoutEventsInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutEventsInput
    connect?: NetworkWhereUniqueInput
  }

  export type ContractCreateNestedOneWithoutEventsInput = {
    create?: XOR<ContractCreateWithoutEventsInput, ContractUncheckedCreateWithoutEventsInput>
    connectOrCreate?: ContractCreateOrConnectWithoutEventsInput
    connect?: ContractWhereUniqueInput
  }

  export type NetworkUpdateOneRequiredWithoutEventsNestedInput = {
    create?: XOR<NetworkCreateWithoutEventsInput, NetworkUncheckedCreateWithoutEventsInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutEventsInput
    upsert?: NetworkUpsertWithoutEventsInput
    connect?: NetworkWhereUniqueInput
    update?: XOR<XOR<NetworkUpdateToOneWithWhereWithoutEventsInput, NetworkUpdateWithoutEventsInput>, NetworkUncheckedUpdateWithoutEventsInput>
  }

  export type ContractUpdateOneRequiredWithoutEventsNestedInput = {
    create?: XOR<ContractCreateWithoutEventsInput, ContractUncheckedCreateWithoutEventsInput>
    connectOrCreate?: ContractCreateOrConnectWithoutEventsInput
    upsert?: ContractUpsertWithoutEventsInput
    connect?: ContractWhereUniqueInput
    update?: XOR<XOR<ContractUpdateToOneWithWhereWithoutEventsInput, ContractUpdateWithoutEventsInput>, ContractUncheckedUpdateWithoutEventsInput>
  }

  export type NetworkCreateNestedOneWithoutFunctionCallsInput = {
    create?: XOR<NetworkCreateWithoutFunctionCallsInput, NetworkUncheckedCreateWithoutFunctionCallsInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutFunctionCallsInput
    connect?: NetworkWhereUniqueInput
  }

  export type ContractCreateNestedOneWithoutFunctionCallsInput = {
    create?: XOR<ContractCreateWithoutFunctionCallsInput, ContractUncheckedCreateWithoutFunctionCallsInput>
    connectOrCreate?: ContractCreateOrConnectWithoutFunctionCallsInput
    connect?: ContractWhereUniqueInput
  }

  export type NetworkUpdateOneRequiredWithoutFunctionCallsNestedInput = {
    create?: XOR<NetworkCreateWithoutFunctionCallsInput, NetworkUncheckedCreateWithoutFunctionCallsInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutFunctionCallsInput
    upsert?: NetworkUpsertWithoutFunctionCallsInput
    connect?: NetworkWhereUniqueInput
    update?: XOR<XOR<NetworkUpdateToOneWithWhereWithoutFunctionCallsInput, NetworkUpdateWithoutFunctionCallsInput>, NetworkUncheckedUpdateWithoutFunctionCallsInput>
  }

  export type ContractUpdateOneRequiredWithoutFunctionCallsNestedInput = {
    create?: XOR<ContractCreateWithoutFunctionCallsInput, ContractUncheckedCreateWithoutFunctionCallsInput>
    connectOrCreate?: ContractCreateOrConnectWithoutFunctionCallsInput
    upsert?: ContractUpsertWithoutFunctionCallsInput
    connect?: ContractWhereUniqueInput
    update?: XOR<XOR<ContractUpdateToOneWithWhereWithoutFunctionCallsInput, ContractUpdateWithoutFunctionCallsInput>, ContractUncheckedUpdateWithoutFunctionCallsInput>
  }

  export type NetworkCreateNestedOneWithoutCheckpointsInput = {
    create?: XOR<NetworkCreateWithoutCheckpointsInput, NetworkUncheckedCreateWithoutCheckpointsInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutCheckpointsInput
    connect?: NetworkWhereUniqueInput
  }

  export type NetworkUpdateOneRequiredWithoutCheckpointsNestedInput = {
    create?: XOR<NetworkCreateWithoutCheckpointsInput, NetworkUncheckedCreateWithoutCheckpointsInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutCheckpointsInput
    upsert?: NetworkUpsertWithoutCheckpointsInput
    connect?: NetworkWhereUniqueInput
    update?: XOR<XOR<NetworkUpdateToOneWithWhereWithoutCheckpointsInput, NetworkUpdateWithoutCheckpointsInput>, NetworkUncheckedUpdateWithoutCheckpointsInput>
  }

  export type NetworkCreateNestedOneWithoutAnomaliesInput = {
    create?: XOR<NetworkCreateWithoutAnomaliesInput, NetworkUncheckedCreateWithoutAnomaliesInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutAnomaliesInput
    connect?: NetworkWhereUniqueInput
  }

  export type NetworkUpdateOneRequiredWithoutAnomaliesNestedInput = {
    create?: XOR<NetworkCreateWithoutAnomaliesInput, NetworkUncheckedCreateWithoutAnomaliesInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutAnomaliesInput
    upsert?: NetworkUpsertWithoutAnomaliesInput
    connect?: NetworkWhereUniqueInput
    update?: XOR<XOR<NetworkUpdateToOneWithWhereWithoutAnomaliesInput, NetworkUpdateWithoutAnomaliesInput>, NetworkUncheckedUpdateWithoutAnomaliesInput>
  }

  export type NetworkCreateNestedOneWithoutNetworkStatsInput = {
    create?: XOR<NetworkCreateWithoutNetworkStatsInput, NetworkUncheckedCreateWithoutNetworkStatsInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutNetworkStatsInput
    connect?: NetworkWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type NetworkUpdateOneRequiredWithoutNetworkStatsNestedInput = {
    create?: XOR<NetworkCreateWithoutNetworkStatsInput, NetworkUncheckedCreateWithoutNetworkStatsInput>
    connectOrCreate?: NetworkCreateOrConnectWithoutNetworkStatsInput
    upsert?: NetworkUpsertWithoutNetworkStatsInput
    connect?: NetworkWhereUniqueInput
    update?: XOR<XOR<NetworkUpdateToOneWithWhereWithoutNetworkStatsInput, NetworkUpdateWithoutNetworkStatsInput>, NetworkUncheckedUpdateWithoutNetworkStatsInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    search?: string
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[]
    notIn?: bigint[] | number[]
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue
    lte?: InputJsonValue
    gt?: InputJsonValue
    gte?: InputJsonValue
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | null
    notIn?: bigint[] | number[] | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type ContractCreateWithoutNetworkInput = {
    address: string
    name: string
    abiVersion: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: EventCreateNestedManyWithoutContractInput
    functionCalls?: FunctionCallCreateNestedManyWithoutContractInput
  }

  export type ContractUncheckedCreateWithoutNetworkInput = {
    id?: number
    address: string
    name: string
    abiVersion: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: EventUncheckedCreateNestedManyWithoutContractInput
    functionCalls?: FunctionCallUncheckedCreateNestedManyWithoutContractInput
  }

  export type ContractCreateOrConnectWithoutNetworkInput = {
    where: ContractWhereUniqueInput
    create: XOR<ContractCreateWithoutNetworkInput, ContractUncheckedCreateWithoutNetworkInput>
  }

  export type ContractCreateManyNetworkInputEnvelope = {
    data: ContractCreateManyNetworkInput | ContractCreateManyNetworkInput[]
    skipDuplicates?: boolean
  }

  export type BlockCreateWithoutNetworkInput = {
    blockNumber: bigint | number
    blockHash: string
    parentHash: string
    timestamp: Date | string
    finalized?: boolean
    gasUsed?: bigint | number | null
    gasLimit?: bigint | number | null
    size?: number | null
    txCount?: number | null
    createdAt?: Date | string
  }

  export type BlockUncheckedCreateWithoutNetworkInput = {
    id?: number
    blockNumber: bigint | number
    blockHash: string
    parentHash: string
    timestamp: Date | string
    finalized?: boolean
    gasUsed?: bigint | number | null
    gasLimit?: bigint | number | null
    size?: number | null
    txCount?: number | null
    createdAt?: Date | string
  }

  export type BlockCreateOrConnectWithoutNetworkInput = {
    where: BlockWhereUniqueInput
    create: XOR<BlockCreateWithoutNetworkInput, BlockUncheckedCreateWithoutNetworkInput>
  }

  export type BlockCreateManyNetworkInputEnvelope = {
    data: BlockCreateManyNetworkInput | BlockCreateManyNetworkInput[]
    skipDuplicates?: boolean
  }

  export type EventCreateWithoutNetworkInput = {
    blockNumber: bigint | number
    txHash: string
    logIndex: number
    eventName: string
    eventSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: boolean
    timestamp: Date | string
    createdAt?: Date | string
    contract: ContractCreateNestedOneWithoutEventsInput
  }

  export type EventUncheckedCreateWithoutNetworkInput = {
    id?: number
    blockNumber: bigint | number
    txHash: string
    logIndex: number
    contractAddress: string
    eventName: string
    eventSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: boolean
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type EventCreateOrConnectWithoutNetworkInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutNetworkInput, EventUncheckedCreateWithoutNetworkInput>
  }

  export type EventCreateManyNetworkInputEnvelope = {
    data: EventCreateManyNetworkInput | EventCreateManyNetworkInput[]
    skipDuplicates?: boolean
  }

  export type FunctionCallCreateWithoutNetworkInput = {
    blockNumber: bigint | number
    txHash: string
    methodName: string
    methodSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    from: string
    value: string
    status: boolean
    gasUsed: bigint | number
    timestamp: Date | string
    createdAt?: Date | string
    contract: ContractCreateNestedOneWithoutFunctionCallsInput
  }

  export type FunctionCallUncheckedCreateWithoutNetworkInput = {
    id?: number
    blockNumber: bigint | number
    txHash: string
    contractAddress: string
    methodName: string
    methodSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    from: string
    value: string
    status: boolean
    gasUsed: bigint | number
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type FunctionCallCreateOrConnectWithoutNetworkInput = {
    where: FunctionCallWhereUniqueInput
    create: XOR<FunctionCallCreateWithoutNetworkInput, FunctionCallUncheckedCreateWithoutNetworkInput>
  }

  export type FunctionCallCreateManyNetworkInputEnvelope = {
    data: FunctionCallCreateManyNetworkInput | FunctionCallCreateManyNetworkInput[]
    skipDuplicates?: boolean
  }

  export type CheckpointCreateWithoutNetworkInput = {
    lastProcessedBlock: bigint | number
    updatedAt?: Date | string
  }

  export type CheckpointUncheckedCreateWithoutNetworkInput = {
    id?: number
    lastProcessedBlock: bigint | number
    updatedAt?: Date | string
  }

  export type CheckpointCreateOrConnectWithoutNetworkInput = {
    where: CheckpointWhereUniqueInput
    create: XOR<CheckpointCreateWithoutNetworkInput, CheckpointUncheckedCreateWithoutNetworkInput>
  }

  export type CheckpointCreateManyNetworkInputEnvelope = {
    data: CheckpointCreateManyNetworkInput | CheckpointCreateManyNetworkInput[]
    skipDuplicates?: boolean
  }

  export type AnomalyCreateWithoutNetworkInput = {
    type: string
    key: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AnomalyUncheckedCreateWithoutNetworkInput = {
    id?: number
    type: string
    key: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AnomalyCreateOrConnectWithoutNetworkInput = {
    where: AnomalyWhereUniqueInput
    create: XOR<AnomalyCreateWithoutNetworkInput, AnomalyUncheckedCreateWithoutNetworkInput>
  }

  export type AnomalyCreateManyNetworkInputEnvelope = {
    data: AnomalyCreateManyNetworkInput | AnomalyCreateManyNetworkInput[]
    skipDuplicates?: boolean
  }

  export type NetworkStatsCreateWithoutNetworkInput = {
    date: Date | string
    totalBlocks?: bigint | number
    totalEvents?: bigint | number
    totalTxs?: bigint | number
    avgBlockTime?: number
    peakTps?: number
    createdAt?: Date | string
  }

  export type NetworkStatsUncheckedCreateWithoutNetworkInput = {
    id?: number
    date: Date | string
    totalBlocks?: bigint | number
    totalEvents?: bigint | number
    totalTxs?: bigint | number
    avgBlockTime?: number
    peakTps?: number
    createdAt?: Date | string
  }

  export type NetworkStatsCreateOrConnectWithoutNetworkInput = {
    where: NetworkStatsWhereUniqueInput
    create: XOR<NetworkStatsCreateWithoutNetworkInput, NetworkStatsUncheckedCreateWithoutNetworkInput>
  }

  export type NetworkStatsCreateManyNetworkInputEnvelope = {
    data: NetworkStatsCreateManyNetworkInput | NetworkStatsCreateManyNetworkInput[]
    skipDuplicates?: boolean
  }

  export type ContractUpsertWithWhereUniqueWithoutNetworkInput = {
    where: ContractWhereUniqueInput
    update: XOR<ContractUpdateWithoutNetworkInput, ContractUncheckedUpdateWithoutNetworkInput>
    create: XOR<ContractCreateWithoutNetworkInput, ContractUncheckedCreateWithoutNetworkInput>
  }

  export type ContractUpdateWithWhereUniqueWithoutNetworkInput = {
    where: ContractWhereUniqueInput
    data: XOR<ContractUpdateWithoutNetworkInput, ContractUncheckedUpdateWithoutNetworkInput>
  }

  export type ContractUpdateManyWithWhereWithoutNetworkInput = {
    where: ContractScalarWhereInput
    data: XOR<ContractUpdateManyMutationInput, ContractUncheckedUpdateManyWithoutNetworkInput>
  }

  export type ContractScalarWhereInput = {
    AND?: ContractScalarWhereInput | ContractScalarWhereInput[]
    OR?: ContractScalarWhereInput[]
    NOT?: ContractScalarWhereInput | ContractScalarWhereInput[]
    id?: IntFilter<"Contract"> | number
    networkId?: IntFilter<"Contract"> | number
    address?: StringFilter<"Contract"> | string
    name?: StringFilter<"Contract"> | string
    abiVersion?: StringFilter<"Contract"> | string
    isActive?: BoolFilter<"Contract"> | boolean
    createdAt?: DateTimeFilter<"Contract"> | Date | string
    updatedAt?: DateTimeFilter<"Contract"> | Date | string
  }

  export type BlockUpsertWithWhereUniqueWithoutNetworkInput = {
    where: BlockWhereUniqueInput
    update: XOR<BlockUpdateWithoutNetworkInput, BlockUncheckedUpdateWithoutNetworkInput>
    create: XOR<BlockCreateWithoutNetworkInput, BlockUncheckedCreateWithoutNetworkInput>
  }

  export type BlockUpdateWithWhereUniqueWithoutNetworkInput = {
    where: BlockWhereUniqueInput
    data: XOR<BlockUpdateWithoutNetworkInput, BlockUncheckedUpdateWithoutNetworkInput>
  }

  export type BlockUpdateManyWithWhereWithoutNetworkInput = {
    where: BlockScalarWhereInput
    data: XOR<BlockUpdateManyMutationInput, BlockUncheckedUpdateManyWithoutNetworkInput>
  }

  export type BlockScalarWhereInput = {
    AND?: BlockScalarWhereInput | BlockScalarWhereInput[]
    OR?: BlockScalarWhereInput[]
    NOT?: BlockScalarWhereInput | BlockScalarWhereInput[]
    id?: IntFilter<"Block"> | number
    networkId?: IntFilter<"Block"> | number
    blockNumber?: BigIntFilter<"Block"> | bigint | number
    blockHash?: StringFilter<"Block"> | string
    parentHash?: StringFilter<"Block"> | string
    timestamp?: DateTimeFilter<"Block"> | Date | string
    finalized?: BoolFilter<"Block"> | boolean
    gasUsed?: BigIntNullableFilter<"Block"> | bigint | number | null
    gasLimit?: BigIntNullableFilter<"Block"> | bigint | number | null
    size?: IntNullableFilter<"Block"> | number | null
    txCount?: IntNullableFilter<"Block"> | number | null
    createdAt?: DateTimeFilter<"Block"> | Date | string
  }

  export type EventUpsertWithWhereUniqueWithoutNetworkInput = {
    where: EventWhereUniqueInput
    update: XOR<EventUpdateWithoutNetworkInput, EventUncheckedUpdateWithoutNetworkInput>
    create: XOR<EventCreateWithoutNetworkInput, EventUncheckedCreateWithoutNetworkInput>
  }

  export type EventUpdateWithWhereUniqueWithoutNetworkInput = {
    where: EventWhereUniqueInput
    data: XOR<EventUpdateWithoutNetworkInput, EventUncheckedUpdateWithoutNetworkInput>
  }

  export type EventUpdateManyWithWhereWithoutNetworkInput = {
    where: EventScalarWhereInput
    data: XOR<EventUpdateManyMutationInput, EventUncheckedUpdateManyWithoutNetworkInput>
  }

  export type EventScalarWhereInput = {
    AND?: EventScalarWhereInput | EventScalarWhereInput[]
    OR?: EventScalarWhereInput[]
    NOT?: EventScalarWhereInput | EventScalarWhereInput[]
    id?: IntFilter<"Event"> | number
    networkId?: IntFilter<"Event"> | number
    blockNumber?: BigIntFilter<"Event"> | bigint | number
    txHash?: StringFilter<"Event"> | string
    logIndex?: IntFilter<"Event"> | number
    contractAddress?: StringFilter<"Event"> | string
    eventName?: StringFilter<"Event"> | string
    eventSignature?: StringFilter<"Event"> | string
    args?: JsonNullableFilter<"Event">
    removed?: BoolFilter<"Event"> | boolean
    timestamp?: DateTimeFilter<"Event"> | Date | string
    createdAt?: DateTimeFilter<"Event"> | Date | string
  }

  export type FunctionCallUpsertWithWhereUniqueWithoutNetworkInput = {
    where: FunctionCallWhereUniqueInput
    update: XOR<FunctionCallUpdateWithoutNetworkInput, FunctionCallUncheckedUpdateWithoutNetworkInput>
    create: XOR<FunctionCallCreateWithoutNetworkInput, FunctionCallUncheckedCreateWithoutNetworkInput>
  }

  export type FunctionCallUpdateWithWhereUniqueWithoutNetworkInput = {
    where: FunctionCallWhereUniqueInput
    data: XOR<FunctionCallUpdateWithoutNetworkInput, FunctionCallUncheckedUpdateWithoutNetworkInput>
  }

  export type FunctionCallUpdateManyWithWhereWithoutNetworkInput = {
    where: FunctionCallScalarWhereInput
    data: XOR<FunctionCallUpdateManyMutationInput, FunctionCallUncheckedUpdateManyWithoutNetworkInput>
  }

  export type FunctionCallScalarWhereInput = {
    AND?: FunctionCallScalarWhereInput | FunctionCallScalarWhereInput[]
    OR?: FunctionCallScalarWhereInput[]
    NOT?: FunctionCallScalarWhereInput | FunctionCallScalarWhereInput[]
    id?: IntFilter<"FunctionCall"> | number
    networkId?: IntFilter<"FunctionCall"> | number
    blockNumber?: BigIntFilter<"FunctionCall"> | bigint | number
    txHash?: StringFilter<"FunctionCall"> | string
    contractAddress?: StringFilter<"FunctionCall"> | string
    methodName?: StringFilter<"FunctionCall"> | string
    methodSignature?: StringFilter<"FunctionCall"> | string
    args?: JsonNullableFilter<"FunctionCall">
    from?: StringFilter<"FunctionCall"> | string
    value?: StringFilter<"FunctionCall"> | string
    status?: BoolFilter<"FunctionCall"> | boolean
    gasUsed?: BigIntFilter<"FunctionCall"> | bigint | number
    timestamp?: DateTimeFilter<"FunctionCall"> | Date | string
    createdAt?: DateTimeFilter<"FunctionCall"> | Date | string
  }

  export type CheckpointUpsertWithWhereUniqueWithoutNetworkInput = {
    where: CheckpointWhereUniqueInput
    update: XOR<CheckpointUpdateWithoutNetworkInput, CheckpointUncheckedUpdateWithoutNetworkInput>
    create: XOR<CheckpointCreateWithoutNetworkInput, CheckpointUncheckedCreateWithoutNetworkInput>
  }

  export type CheckpointUpdateWithWhereUniqueWithoutNetworkInput = {
    where: CheckpointWhereUniqueInput
    data: XOR<CheckpointUpdateWithoutNetworkInput, CheckpointUncheckedUpdateWithoutNetworkInput>
  }

  export type CheckpointUpdateManyWithWhereWithoutNetworkInput = {
    where: CheckpointScalarWhereInput
    data: XOR<CheckpointUpdateManyMutationInput, CheckpointUncheckedUpdateManyWithoutNetworkInput>
  }

  export type CheckpointScalarWhereInput = {
    AND?: CheckpointScalarWhereInput | CheckpointScalarWhereInput[]
    OR?: CheckpointScalarWhereInput[]
    NOT?: CheckpointScalarWhereInput | CheckpointScalarWhereInput[]
    id?: IntFilter<"Checkpoint"> | number
    networkId?: IntFilter<"Checkpoint"> | number
    lastProcessedBlock?: BigIntFilter<"Checkpoint"> | bigint | number
    updatedAt?: DateTimeFilter<"Checkpoint"> | Date | string
  }

  export type AnomalyUpsertWithWhereUniqueWithoutNetworkInput = {
    where: AnomalyWhereUniqueInput
    update: XOR<AnomalyUpdateWithoutNetworkInput, AnomalyUncheckedUpdateWithoutNetworkInput>
    create: XOR<AnomalyCreateWithoutNetworkInput, AnomalyUncheckedCreateWithoutNetworkInput>
  }

  export type AnomalyUpdateWithWhereUniqueWithoutNetworkInput = {
    where: AnomalyWhereUniqueInput
    data: XOR<AnomalyUpdateWithoutNetworkInput, AnomalyUncheckedUpdateWithoutNetworkInput>
  }

  export type AnomalyUpdateManyWithWhereWithoutNetworkInput = {
    where: AnomalyScalarWhereInput
    data: XOR<AnomalyUpdateManyMutationInput, AnomalyUncheckedUpdateManyWithoutNetworkInput>
  }

  export type AnomalyScalarWhereInput = {
    AND?: AnomalyScalarWhereInput | AnomalyScalarWhereInput[]
    OR?: AnomalyScalarWhereInput[]
    NOT?: AnomalyScalarWhereInput | AnomalyScalarWhereInput[]
    id?: IntFilter<"Anomaly"> | number
    networkId?: IntFilter<"Anomaly"> | number
    type?: StringFilter<"Anomaly"> | string
    key?: StringFilter<"Anomaly"> | string
    details?: JsonNullableFilter<"Anomaly">
    createdAt?: DateTimeFilter<"Anomaly"> | Date | string
  }

  export type NetworkStatsUpsertWithWhereUniqueWithoutNetworkInput = {
    where: NetworkStatsWhereUniqueInput
    update: XOR<NetworkStatsUpdateWithoutNetworkInput, NetworkStatsUncheckedUpdateWithoutNetworkInput>
    create: XOR<NetworkStatsCreateWithoutNetworkInput, NetworkStatsUncheckedCreateWithoutNetworkInput>
  }

  export type NetworkStatsUpdateWithWhereUniqueWithoutNetworkInput = {
    where: NetworkStatsWhereUniqueInput
    data: XOR<NetworkStatsUpdateWithoutNetworkInput, NetworkStatsUncheckedUpdateWithoutNetworkInput>
  }

  export type NetworkStatsUpdateManyWithWhereWithoutNetworkInput = {
    where: NetworkStatsScalarWhereInput
    data: XOR<NetworkStatsUpdateManyMutationInput, NetworkStatsUncheckedUpdateManyWithoutNetworkInput>
  }

  export type NetworkStatsScalarWhereInput = {
    AND?: NetworkStatsScalarWhereInput | NetworkStatsScalarWhereInput[]
    OR?: NetworkStatsScalarWhereInput[]
    NOT?: NetworkStatsScalarWhereInput | NetworkStatsScalarWhereInput[]
    id?: IntFilter<"NetworkStats"> | number
    networkId?: IntFilter<"NetworkStats"> | number
    date?: DateTimeFilter<"NetworkStats"> | Date | string
    totalBlocks?: BigIntFilter<"NetworkStats"> | bigint | number
    totalEvents?: BigIntFilter<"NetworkStats"> | bigint | number
    totalTxs?: BigIntFilter<"NetworkStats"> | bigint | number
    avgBlockTime?: FloatFilter<"NetworkStats"> | number
    peakTps?: FloatFilter<"NetworkStats"> | number
    createdAt?: DateTimeFilter<"NetworkStats"> | Date | string
  }

  export type NetworkCreateWithoutContractsInput = {
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    blocks?: BlockCreateNestedManyWithoutNetworkInput
    events?: EventCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsCreateNestedManyWithoutNetworkInput
  }

  export type NetworkUncheckedCreateWithoutContractsInput = {
    id?: number
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    blocks?: BlockUncheckedCreateNestedManyWithoutNetworkInput
    events?: EventUncheckedCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallUncheckedCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointUncheckedCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyUncheckedCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsUncheckedCreateNestedManyWithoutNetworkInput
  }

  export type NetworkCreateOrConnectWithoutContractsInput = {
    where: NetworkWhereUniqueInput
    create: XOR<NetworkCreateWithoutContractsInput, NetworkUncheckedCreateWithoutContractsInput>
  }

  export type EventCreateWithoutContractInput = {
    blockNumber: bigint | number
    txHash: string
    logIndex: number
    eventName: string
    eventSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: boolean
    timestamp: Date | string
    createdAt?: Date | string
    network: NetworkCreateNestedOneWithoutEventsInput
  }

  export type EventUncheckedCreateWithoutContractInput = {
    id?: number
    blockNumber: bigint | number
    txHash: string
    logIndex: number
    eventName: string
    eventSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: boolean
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type EventCreateOrConnectWithoutContractInput = {
    where: EventWhereUniqueInput
    create: XOR<EventCreateWithoutContractInput, EventUncheckedCreateWithoutContractInput>
  }

  export type EventCreateManyContractInputEnvelope = {
    data: EventCreateManyContractInput | EventCreateManyContractInput[]
    skipDuplicates?: boolean
  }

  export type FunctionCallCreateWithoutContractInput = {
    blockNumber: bigint | number
    txHash: string
    methodName: string
    methodSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    from: string
    value: string
    status: boolean
    gasUsed: bigint | number
    timestamp: Date | string
    createdAt?: Date | string
    network: NetworkCreateNestedOneWithoutFunctionCallsInput
  }

  export type FunctionCallUncheckedCreateWithoutContractInput = {
    id?: number
    blockNumber: bigint | number
    txHash: string
    methodName: string
    methodSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    from: string
    value: string
    status: boolean
    gasUsed: bigint | number
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type FunctionCallCreateOrConnectWithoutContractInput = {
    where: FunctionCallWhereUniqueInput
    create: XOR<FunctionCallCreateWithoutContractInput, FunctionCallUncheckedCreateWithoutContractInput>
  }

  export type FunctionCallCreateManyContractInputEnvelope = {
    data: FunctionCallCreateManyContractInput | FunctionCallCreateManyContractInput[]
    skipDuplicates?: boolean
  }

  export type NetworkUpsertWithoutContractsInput = {
    update: XOR<NetworkUpdateWithoutContractsInput, NetworkUncheckedUpdateWithoutContractsInput>
    create: XOR<NetworkCreateWithoutContractsInput, NetworkUncheckedCreateWithoutContractsInput>
    where?: NetworkWhereInput
  }

  export type NetworkUpdateToOneWithWhereWithoutContractsInput = {
    where?: NetworkWhereInput
    data: XOR<NetworkUpdateWithoutContractsInput, NetworkUncheckedUpdateWithoutContractsInput>
  }

  export type NetworkUpdateWithoutContractsInput = {
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    blocks?: BlockUpdateManyWithoutNetworkNestedInput
    events?: EventUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkUncheckedUpdateWithoutContractsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    blocks?: BlockUncheckedUpdateManyWithoutNetworkNestedInput
    events?: EventUncheckedUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUncheckedUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUncheckedUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUncheckedUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUncheckedUpdateManyWithoutNetworkNestedInput
  }

  export type EventUpsertWithWhereUniqueWithoutContractInput = {
    where: EventWhereUniqueInput
    update: XOR<EventUpdateWithoutContractInput, EventUncheckedUpdateWithoutContractInput>
    create: XOR<EventCreateWithoutContractInput, EventUncheckedCreateWithoutContractInput>
  }

  export type EventUpdateWithWhereUniqueWithoutContractInput = {
    where: EventWhereUniqueInput
    data: XOR<EventUpdateWithoutContractInput, EventUncheckedUpdateWithoutContractInput>
  }

  export type EventUpdateManyWithWhereWithoutContractInput = {
    where: EventScalarWhereInput
    data: XOR<EventUpdateManyMutationInput, EventUncheckedUpdateManyWithoutContractInput>
  }

  export type FunctionCallUpsertWithWhereUniqueWithoutContractInput = {
    where: FunctionCallWhereUniqueInput
    update: XOR<FunctionCallUpdateWithoutContractInput, FunctionCallUncheckedUpdateWithoutContractInput>
    create: XOR<FunctionCallCreateWithoutContractInput, FunctionCallUncheckedCreateWithoutContractInput>
  }

  export type FunctionCallUpdateWithWhereUniqueWithoutContractInput = {
    where: FunctionCallWhereUniqueInput
    data: XOR<FunctionCallUpdateWithoutContractInput, FunctionCallUncheckedUpdateWithoutContractInput>
  }

  export type FunctionCallUpdateManyWithWhereWithoutContractInput = {
    where: FunctionCallScalarWhereInput
    data: XOR<FunctionCallUpdateManyMutationInput, FunctionCallUncheckedUpdateManyWithoutContractInput>
  }

  export type NetworkCreateWithoutBlocksInput = {
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractCreateNestedManyWithoutNetworkInput
    events?: EventCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsCreateNestedManyWithoutNetworkInput
  }

  export type NetworkUncheckedCreateWithoutBlocksInput = {
    id?: number
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractUncheckedCreateNestedManyWithoutNetworkInput
    events?: EventUncheckedCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallUncheckedCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointUncheckedCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyUncheckedCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsUncheckedCreateNestedManyWithoutNetworkInput
  }

  export type NetworkCreateOrConnectWithoutBlocksInput = {
    where: NetworkWhereUniqueInput
    create: XOR<NetworkCreateWithoutBlocksInput, NetworkUncheckedCreateWithoutBlocksInput>
  }

  export type NetworkUpsertWithoutBlocksInput = {
    update: XOR<NetworkUpdateWithoutBlocksInput, NetworkUncheckedUpdateWithoutBlocksInput>
    create: XOR<NetworkCreateWithoutBlocksInput, NetworkUncheckedCreateWithoutBlocksInput>
    where?: NetworkWhereInput
  }

  export type NetworkUpdateToOneWithWhereWithoutBlocksInput = {
    where?: NetworkWhereInput
    data: XOR<NetworkUpdateWithoutBlocksInput, NetworkUncheckedUpdateWithoutBlocksInput>
  }

  export type NetworkUpdateWithoutBlocksInput = {
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUpdateManyWithoutNetworkNestedInput
    events?: EventUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkUncheckedUpdateWithoutBlocksInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUncheckedUpdateManyWithoutNetworkNestedInput
    events?: EventUncheckedUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUncheckedUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUncheckedUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUncheckedUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUncheckedUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkCreateWithoutEventsInput = {
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractCreateNestedManyWithoutNetworkInput
    blocks?: BlockCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsCreateNestedManyWithoutNetworkInput
  }

  export type NetworkUncheckedCreateWithoutEventsInput = {
    id?: number
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractUncheckedCreateNestedManyWithoutNetworkInput
    blocks?: BlockUncheckedCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallUncheckedCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointUncheckedCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyUncheckedCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsUncheckedCreateNestedManyWithoutNetworkInput
  }

  export type NetworkCreateOrConnectWithoutEventsInput = {
    where: NetworkWhereUniqueInput
    create: XOR<NetworkCreateWithoutEventsInput, NetworkUncheckedCreateWithoutEventsInput>
  }

  export type ContractCreateWithoutEventsInput = {
    address: string
    name: string
    abiVersion: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    network: NetworkCreateNestedOneWithoutContractsInput
    functionCalls?: FunctionCallCreateNestedManyWithoutContractInput
  }

  export type ContractUncheckedCreateWithoutEventsInput = {
    id?: number
    networkId: number
    address: string
    name: string
    abiVersion: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    functionCalls?: FunctionCallUncheckedCreateNestedManyWithoutContractInput
  }

  export type ContractCreateOrConnectWithoutEventsInput = {
    where: ContractWhereUniqueInput
    create: XOR<ContractCreateWithoutEventsInput, ContractUncheckedCreateWithoutEventsInput>
  }

  export type NetworkUpsertWithoutEventsInput = {
    update: XOR<NetworkUpdateWithoutEventsInput, NetworkUncheckedUpdateWithoutEventsInput>
    create: XOR<NetworkCreateWithoutEventsInput, NetworkUncheckedCreateWithoutEventsInput>
    where?: NetworkWhereInput
  }

  export type NetworkUpdateToOneWithWhereWithoutEventsInput = {
    where?: NetworkWhereInput
    data: XOR<NetworkUpdateWithoutEventsInput, NetworkUncheckedUpdateWithoutEventsInput>
  }

  export type NetworkUpdateWithoutEventsInput = {
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkUncheckedUpdateWithoutEventsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUncheckedUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUncheckedUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUncheckedUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUncheckedUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUncheckedUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUncheckedUpdateManyWithoutNetworkNestedInput
  }

  export type ContractUpsertWithoutEventsInput = {
    update: XOR<ContractUpdateWithoutEventsInput, ContractUncheckedUpdateWithoutEventsInput>
    create: XOR<ContractCreateWithoutEventsInput, ContractUncheckedCreateWithoutEventsInput>
    where?: ContractWhereInput
  }

  export type ContractUpdateToOneWithWhereWithoutEventsInput = {
    where?: ContractWhereInput
    data: XOR<ContractUpdateWithoutEventsInput, ContractUncheckedUpdateWithoutEventsInput>
  }

  export type ContractUpdateWithoutEventsInput = {
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutContractsNestedInput
    functionCalls?: FunctionCallUpdateManyWithoutContractNestedInput
  }

  export type ContractUncheckedUpdateWithoutEventsInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    functionCalls?: FunctionCallUncheckedUpdateManyWithoutContractNestedInput
  }

  export type NetworkCreateWithoutFunctionCallsInput = {
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractCreateNestedManyWithoutNetworkInput
    blocks?: BlockCreateNestedManyWithoutNetworkInput
    events?: EventCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsCreateNestedManyWithoutNetworkInput
  }

  export type NetworkUncheckedCreateWithoutFunctionCallsInput = {
    id?: number
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractUncheckedCreateNestedManyWithoutNetworkInput
    blocks?: BlockUncheckedCreateNestedManyWithoutNetworkInput
    events?: EventUncheckedCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointUncheckedCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyUncheckedCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsUncheckedCreateNestedManyWithoutNetworkInput
  }

  export type NetworkCreateOrConnectWithoutFunctionCallsInput = {
    where: NetworkWhereUniqueInput
    create: XOR<NetworkCreateWithoutFunctionCallsInput, NetworkUncheckedCreateWithoutFunctionCallsInput>
  }

  export type ContractCreateWithoutFunctionCallsInput = {
    address: string
    name: string
    abiVersion: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    network: NetworkCreateNestedOneWithoutContractsInput
    events?: EventCreateNestedManyWithoutContractInput
  }

  export type ContractUncheckedCreateWithoutFunctionCallsInput = {
    id?: number
    networkId: number
    address: string
    name: string
    abiVersion: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
    events?: EventUncheckedCreateNestedManyWithoutContractInput
  }

  export type ContractCreateOrConnectWithoutFunctionCallsInput = {
    where: ContractWhereUniqueInput
    create: XOR<ContractCreateWithoutFunctionCallsInput, ContractUncheckedCreateWithoutFunctionCallsInput>
  }

  export type NetworkUpsertWithoutFunctionCallsInput = {
    update: XOR<NetworkUpdateWithoutFunctionCallsInput, NetworkUncheckedUpdateWithoutFunctionCallsInput>
    create: XOR<NetworkCreateWithoutFunctionCallsInput, NetworkUncheckedCreateWithoutFunctionCallsInput>
    where?: NetworkWhereInput
  }

  export type NetworkUpdateToOneWithWhereWithoutFunctionCallsInput = {
    where?: NetworkWhereInput
    data: XOR<NetworkUpdateWithoutFunctionCallsInput, NetworkUncheckedUpdateWithoutFunctionCallsInput>
  }

  export type NetworkUpdateWithoutFunctionCallsInput = {
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUpdateManyWithoutNetworkNestedInput
    events?: EventUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkUncheckedUpdateWithoutFunctionCallsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUncheckedUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUncheckedUpdateManyWithoutNetworkNestedInput
    events?: EventUncheckedUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUncheckedUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUncheckedUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUncheckedUpdateManyWithoutNetworkNestedInput
  }

  export type ContractUpsertWithoutFunctionCallsInput = {
    update: XOR<ContractUpdateWithoutFunctionCallsInput, ContractUncheckedUpdateWithoutFunctionCallsInput>
    create: XOR<ContractCreateWithoutFunctionCallsInput, ContractUncheckedCreateWithoutFunctionCallsInput>
    where?: ContractWhereInput
  }

  export type ContractUpdateToOneWithWhereWithoutFunctionCallsInput = {
    where?: ContractWhereInput
    data: XOR<ContractUpdateWithoutFunctionCallsInput, ContractUncheckedUpdateWithoutFunctionCallsInput>
  }

  export type ContractUpdateWithoutFunctionCallsInput = {
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutContractsNestedInput
    events?: EventUpdateManyWithoutContractNestedInput
  }

  export type ContractUncheckedUpdateWithoutFunctionCallsInput = {
    id?: IntFieldUpdateOperationsInput | number
    networkId?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: EventUncheckedUpdateManyWithoutContractNestedInput
  }

  export type NetworkCreateWithoutCheckpointsInput = {
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractCreateNestedManyWithoutNetworkInput
    blocks?: BlockCreateNestedManyWithoutNetworkInput
    events?: EventCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsCreateNestedManyWithoutNetworkInput
  }

  export type NetworkUncheckedCreateWithoutCheckpointsInput = {
    id?: number
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractUncheckedCreateNestedManyWithoutNetworkInput
    blocks?: BlockUncheckedCreateNestedManyWithoutNetworkInput
    events?: EventUncheckedCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallUncheckedCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyUncheckedCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsUncheckedCreateNestedManyWithoutNetworkInput
  }

  export type NetworkCreateOrConnectWithoutCheckpointsInput = {
    where: NetworkWhereUniqueInput
    create: XOR<NetworkCreateWithoutCheckpointsInput, NetworkUncheckedCreateWithoutCheckpointsInput>
  }

  export type NetworkUpsertWithoutCheckpointsInput = {
    update: XOR<NetworkUpdateWithoutCheckpointsInput, NetworkUncheckedUpdateWithoutCheckpointsInput>
    create: XOR<NetworkCreateWithoutCheckpointsInput, NetworkUncheckedCreateWithoutCheckpointsInput>
    where?: NetworkWhereInput
  }

  export type NetworkUpdateToOneWithWhereWithoutCheckpointsInput = {
    where?: NetworkWhereInput
    data: XOR<NetworkUpdateWithoutCheckpointsInput, NetworkUncheckedUpdateWithoutCheckpointsInput>
  }

  export type NetworkUpdateWithoutCheckpointsInput = {
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUpdateManyWithoutNetworkNestedInput
    events?: EventUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkUncheckedUpdateWithoutCheckpointsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUncheckedUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUncheckedUpdateManyWithoutNetworkNestedInput
    events?: EventUncheckedUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUncheckedUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUncheckedUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUncheckedUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkCreateWithoutAnomaliesInput = {
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractCreateNestedManyWithoutNetworkInput
    blocks?: BlockCreateNestedManyWithoutNetworkInput
    events?: EventCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsCreateNestedManyWithoutNetworkInput
  }

  export type NetworkUncheckedCreateWithoutAnomaliesInput = {
    id?: number
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractUncheckedCreateNestedManyWithoutNetworkInput
    blocks?: BlockUncheckedCreateNestedManyWithoutNetworkInput
    events?: EventUncheckedCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallUncheckedCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointUncheckedCreateNestedManyWithoutNetworkInput
    networkStats?: NetworkStatsUncheckedCreateNestedManyWithoutNetworkInput
  }

  export type NetworkCreateOrConnectWithoutAnomaliesInput = {
    where: NetworkWhereUniqueInput
    create: XOR<NetworkCreateWithoutAnomaliesInput, NetworkUncheckedCreateWithoutAnomaliesInput>
  }

  export type NetworkUpsertWithoutAnomaliesInput = {
    update: XOR<NetworkUpdateWithoutAnomaliesInput, NetworkUncheckedUpdateWithoutAnomaliesInput>
    create: XOR<NetworkCreateWithoutAnomaliesInput, NetworkUncheckedCreateWithoutAnomaliesInput>
    where?: NetworkWhereInput
  }

  export type NetworkUpdateToOneWithWhereWithoutAnomaliesInput = {
    where?: NetworkWhereInput
    data: XOR<NetworkUpdateWithoutAnomaliesInput, NetworkUncheckedUpdateWithoutAnomaliesInput>
  }

  export type NetworkUpdateWithoutAnomaliesInput = {
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUpdateManyWithoutNetworkNestedInput
    events?: EventUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkUncheckedUpdateWithoutAnomaliesInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUncheckedUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUncheckedUpdateManyWithoutNetworkNestedInput
    events?: EventUncheckedUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUncheckedUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUncheckedUpdateManyWithoutNetworkNestedInput
    networkStats?: NetworkStatsUncheckedUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkCreateWithoutNetworkStatsInput = {
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractCreateNestedManyWithoutNetworkInput
    blocks?: BlockCreateNestedManyWithoutNetworkInput
    events?: EventCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyCreateNestedManyWithoutNetworkInput
  }

  export type NetworkUncheckedCreateWithoutNetworkStatsInput = {
    id?: number
    name: string
    chainId: bigint | number
    displayName: string
    rpcUrls: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock: bigint | number
    confirmations?: number
    scanBlockSpan?: number
    parallelRequests?: number
    isActive?: boolean
    lastBlock?: bigint | number | null
    lastUpdated?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    contracts?: ContractUncheckedCreateNestedManyWithoutNetworkInput
    blocks?: BlockUncheckedCreateNestedManyWithoutNetworkInput
    events?: EventUncheckedCreateNestedManyWithoutNetworkInput
    functionCalls?: FunctionCallUncheckedCreateNestedManyWithoutNetworkInput
    checkpoints?: CheckpointUncheckedCreateNestedManyWithoutNetworkInput
    anomalies?: AnomalyUncheckedCreateNestedManyWithoutNetworkInput
  }

  export type NetworkCreateOrConnectWithoutNetworkStatsInput = {
    where: NetworkWhereUniqueInput
    create: XOR<NetworkCreateWithoutNetworkStatsInput, NetworkUncheckedCreateWithoutNetworkStatsInput>
  }

  export type NetworkUpsertWithoutNetworkStatsInput = {
    update: XOR<NetworkUpdateWithoutNetworkStatsInput, NetworkUncheckedUpdateWithoutNetworkStatsInput>
    create: XOR<NetworkCreateWithoutNetworkStatsInput, NetworkUncheckedCreateWithoutNetworkStatsInput>
    where?: NetworkWhereInput
  }

  export type NetworkUpdateToOneWithWhereWithoutNetworkStatsInput = {
    where?: NetworkWhereInput
    data: XOR<NetworkUpdateWithoutNetworkStatsInput, NetworkUncheckedUpdateWithoutNetworkStatsInput>
  }

  export type NetworkUpdateWithoutNetworkStatsInput = {
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUpdateManyWithoutNetworkNestedInput
    events?: EventUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUpdateManyWithoutNetworkNestedInput
  }

  export type NetworkUncheckedUpdateWithoutNetworkStatsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    chainId?: BigIntFieldUpdateOperationsInput | bigint | number
    displayName?: StringFieldUpdateOperationsInput | string
    rpcUrls?: JsonNullValueInput | InputJsonValue
    wsUrls?: NullableJsonNullValueInput | InputJsonValue
    startBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    confirmations?: IntFieldUpdateOperationsInput | number
    scanBlockSpan?: IntFieldUpdateOperationsInput | number
    parallelRequests?: IntFieldUpdateOperationsInput | number
    isActive?: BoolFieldUpdateOperationsInput | boolean
    lastBlock?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    lastUpdated?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contracts?: ContractUncheckedUpdateManyWithoutNetworkNestedInput
    blocks?: BlockUncheckedUpdateManyWithoutNetworkNestedInput
    events?: EventUncheckedUpdateManyWithoutNetworkNestedInput
    functionCalls?: FunctionCallUncheckedUpdateManyWithoutNetworkNestedInput
    checkpoints?: CheckpointUncheckedUpdateManyWithoutNetworkNestedInput
    anomalies?: AnomalyUncheckedUpdateManyWithoutNetworkNestedInput
  }

  export type ContractCreateManyNetworkInput = {
    id?: number
    address: string
    name: string
    abiVersion: string
    isActive?: boolean
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type BlockCreateManyNetworkInput = {
    id?: number
    blockNumber: bigint | number
    blockHash: string
    parentHash: string
    timestamp: Date | string
    finalized?: boolean
    gasUsed?: bigint | number | null
    gasLimit?: bigint | number | null
    size?: number | null
    txCount?: number | null
    createdAt?: Date | string
  }

  export type EventCreateManyNetworkInput = {
    id?: number
    blockNumber: bigint | number
    txHash: string
    logIndex: number
    contractAddress: string
    eventName: string
    eventSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: boolean
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type FunctionCallCreateManyNetworkInput = {
    id?: number
    blockNumber: bigint | number
    txHash: string
    contractAddress: string
    methodName: string
    methodSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    from: string
    value: string
    status: boolean
    gasUsed: bigint | number
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type CheckpointCreateManyNetworkInput = {
    id?: number
    lastProcessedBlock: bigint | number
    updatedAt?: Date | string
  }

  export type AnomalyCreateManyNetworkInput = {
    id?: number
    type: string
    key: string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type NetworkStatsCreateManyNetworkInput = {
    id?: number
    date: Date | string
    totalBlocks?: bigint | number
    totalEvents?: bigint | number
    totalTxs?: bigint | number
    avgBlockTime?: number
    peakTps?: number
    createdAt?: Date | string
  }

  export type ContractUpdateWithoutNetworkInput = {
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: EventUpdateManyWithoutContractNestedInput
    functionCalls?: FunctionCallUpdateManyWithoutContractNestedInput
  }

  export type ContractUncheckedUpdateWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    events?: EventUncheckedUpdateManyWithoutContractNestedInput
    functionCalls?: FunctionCallUncheckedUpdateManyWithoutContractNestedInput
  }

  export type ContractUncheckedUpdateManyWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    address?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    abiVersion?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlockUpdateWithoutNetworkInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    blockHash?: StringFieldUpdateOperationsInput | string
    parentHash?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    finalized?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    gasLimit?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    size?: NullableIntFieldUpdateOperationsInput | number | null
    txCount?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlockUncheckedUpdateWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    blockHash?: StringFieldUpdateOperationsInput | string
    parentHash?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    finalized?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    gasLimit?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    size?: NullableIntFieldUpdateOperationsInput | number | null
    txCount?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type BlockUncheckedUpdateManyWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    blockHash?: StringFieldUpdateOperationsInput | string
    parentHash?: StringFieldUpdateOperationsInput | string
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    finalized?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    gasLimit?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    size?: NullableIntFieldUpdateOperationsInput | number | null
    txCount?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventUpdateWithoutNetworkInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    logIndex?: IntFieldUpdateOperationsInput | number
    eventName?: StringFieldUpdateOperationsInput | string
    eventSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: BoolFieldUpdateOperationsInput | boolean
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contract?: ContractUpdateOneRequiredWithoutEventsNestedInput
  }

  export type EventUncheckedUpdateWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    logIndex?: IntFieldUpdateOperationsInput | number
    contractAddress?: StringFieldUpdateOperationsInput | string
    eventName?: StringFieldUpdateOperationsInput | string
    eventSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: BoolFieldUpdateOperationsInput | boolean
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventUncheckedUpdateManyWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    logIndex?: IntFieldUpdateOperationsInput | number
    contractAddress?: StringFieldUpdateOperationsInput | string
    eventName?: StringFieldUpdateOperationsInput | string
    eventSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: BoolFieldUpdateOperationsInput | boolean
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FunctionCallUpdateWithoutNetworkInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    methodName?: StringFieldUpdateOperationsInput | string
    methodSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    from?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    status?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    contract?: ContractUpdateOneRequiredWithoutFunctionCallsNestedInput
  }

  export type FunctionCallUncheckedUpdateWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    contractAddress?: StringFieldUpdateOperationsInput | string
    methodName?: StringFieldUpdateOperationsInput | string
    methodSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    from?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    status?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FunctionCallUncheckedUpdateManyWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    contractAddress?: StringFieldUpdateOperationsInput | string
    methodName?: StringFieldUpdateOperationsInput | string
    methodSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    from?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    status?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CheckpointUpdateWithoutNetworkInput = {
    lastProcessedBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CheckpointUncheckedUpdateWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    lastProcessedBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CheckpointUncheckedUpdateManyWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    lastProcessedBlock?: BigIntFieldUpdateOperationsInput | bigint | number
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnomalyUpdateWithoutNetworkInput = {
    type?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnomalyUncheckedUpdateWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnomalyUncheckedUpdateManyWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    type?: StringFieldUpdateOperationsInput | string
    key?: StringFieldUpdateOperationsInput | string
    details?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NetworkStatsUpdateWithoutNetworkInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBlocks?: BigIntFieldUpdateOperationsInput | bigint | number
    totalEvents?: BigIntFieldUpdateOperationsInput | bigint | number
    totalTxs?: BigIntFieldUpdateOperationsInput | bigint | number
    avgBlockTime?: FloatFieldUpdateOperationsInput | number
    peakTps?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NetworkStatsUncheckedUpdateWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBlocks?: BigIntFieldUpdateOperationsInput | bigint | number
    totalEvents?: BigIntFieldUpdateOperationsInput | bigint | number
    totalTxs?: BigIntFieldUpdateOperationsInput | bigint | number
    avgBlockTime?: FloatFieldUpdateOperationsInput | number
    peakTps?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type NetworkStatsUncheckedUpdateManyWithoutNetworkInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    totalBlocks?: BigIntFieldUpdateOperationsInput | bigint | number
    totalEvents?: BigIntFieldUpdateOperationsInput | bigint | number
    totalTxs?: BigIntFieldUpdateOperationsInput | bigint | number
    avgBlockTime?: FloatFieldUpdateOperationsInput | number
    peakTps?: FloatFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventCreateManyContractInput = {
    id?: number
    blockNumber: bigint | number
    txHash: string
    logIndex: number
    eventName: string
    eventSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: boolean
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type FunctionCallCreateManyContractInput = {
    id?: number
    blockNumber: bigint | number
    txHash: string
    methodName: string
    methodSignature: string
    args?: NullableJsonNullValueInput | InputJsonValue
    from: string
    value: string
    status: boolean
    gasUsed: bigint | number
    timestamp: Date | string
    createdAt?: Date | string
  }

  export type EventUpdateWithoutContractInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    logIndex?: IntFieldUpdateOperationsInput | number
    eventName?: StringFieldUpdateOperationsInput | string
    eventSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: BoolFieldUpdateOperationsInput | boolean
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutEventsNestedInput
  }

  export type EventUncheckedUpdateWithoutContractInput = {
    id?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    logIndex?: IntFieldUpdateOperationsInput | number
    eventName?: StringFieldUpdateOperationsInput | string
    eventSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: BoolFieldUpdateOperationsInput | boolean
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type EventUncheckedUpdateManyWithoutContractInput = {
    id?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    logIndex?: IntFieldUpdateOperationsInput | number
    eventName?: StringFieldUpdateOperationsInput | string
    eventSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    removed?: BoolFieldUpdateOperationsInput | boolean
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FunctionCallUpdateWithoutContractInput = {
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    methodName?: StringFieldUpdateOperationsInput | string
    methodSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    from?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    status?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    network?: NetworkUpdateOneRequiredWithoutFunctionCallsNestedInput
  }

  export type FunctionCallUncheckedUpdateWithoutContractInput = {
    id?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    methodName?: StringFieldUpdateOperationsInput | string
    methodSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    from?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    status?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type FunctionCallUncheckedUpdateManyWithoutContractInput = {
    id?: IntFieldUpdateOperationsInput | number
    blockNumber?: BigIntFieldUpdateOperationsInput | bigint | number
    txHash?: StringFieldUpdateOperationsInput | string
    methodName?: StringFieldUpdateOperationsInput | string
    methodSignature?: StringFieldUpdateOperationsInput | string
    args?: NullableJsonNullValueInput | InputJsonValue
    from?: StringFieldUpdateOperationsInput | string
    value?: StringFieldUpdateOperationsInput | string
    status?: BoolFieldUpdateOperationsInput | boolean
    gasUsed?: BigIntFieldUpdateOperationsInput | bigint | number
    timestamp?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}