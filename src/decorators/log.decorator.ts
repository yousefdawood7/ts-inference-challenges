function log(target: any, propertyKey: string, descriptor: PropertyDescriptor) {
  console.log(target.tester);
  console.log(propertyKey);
  console.log(descriptor);

  return;
}

class User {
  constructor(private firstName: string) {}

  tester() {
    console.log("ASDASDASD");
  }

  @log
  hiUser() {
    return `Hi ${this.firstName}`;
  }
}
