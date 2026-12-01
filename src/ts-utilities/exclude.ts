type MyExclude<T, U> = T extends U ? never : T;
type Test = MyExclude<PromiseLike<string>, null>; // string
