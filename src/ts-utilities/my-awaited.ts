//! We put the recursion in the nested condition to prevent the user from even passing non promise (also using constraints in here)

type MyAwaited<T extends PromiseLike<any>> =
  T extends PromiseLike<infer R>
    ? R extends PromiseLike<any>
      ? MyAwaited<R>
      : R
    : never;
