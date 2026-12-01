function withTimestamp<T extends new (...args: any[]) => {}>(Base: T) {
  return class extends Base {
    createdAt = new Date();
  };
}

@withTimestamp
class Users {
  firstName = "Yousef";
}

const yousef = new Users() as Users & { createdAt: Date };

console.log(yousef.createdAt);
