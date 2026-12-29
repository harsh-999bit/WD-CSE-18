/**
 * 03 - Prototypes, Classes, `this`, call(), apply(), and bind()
 */

class Person {
  constructor(name) {
    this.name = name;
  }

  introduce(role, city) {
    return `${this.name} — ${role} from ${city}`;
  }
}

class Student extends Person {
  constructor(name, course) {
    super(name);
    this.course = course;
  }

  summary() {
    return `${this.name} studies ${this.course}`;
  }
}

const alice = new Student("Alice", "Frontend Engineering");
const bob = { name: "Bob" };

console.log(alice.summary());
console.log("call:", alice.introduce.call(bob, "Designer", "Pune"));
console.log("apply:", alice.introduce.apply(bob, ["Mentor", "Delhi"]));
const boundIntro = alice.introduce.bind(bob, "Developer", "Mumbai");
console.log("bind:", boundIntro());
