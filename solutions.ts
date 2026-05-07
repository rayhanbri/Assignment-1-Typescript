// caution delete dist folder before submitting the assignements

// problem 1

const filterEvenNumbers = (number: number[]): number[] => {
  const evenNumbers: number[] = [];
  number.map((num: number) => {
    if (num % 2 === 0) {
      evenNumbers.push(num);
    }
  });
  return evenNumbers;
};

filterEvenNumbers([1, 2, 3, 4, 5, 6]);

// problem 2
const reverseString = (input: string): string => {
  const singleWord = input.split("").reverse().join("");
  return singleWord;
};

reverseString("typescript");

// problem 3

type StringOrNumber = string | number;

const checkType = (input: StringOrNumber) => {
  if (typeof input === "string") {
    return "String";
  } else {
    typeof input === "number";
  }
  {
    return "Number";
  }
};

checkType(4);

// problem 4

const getProperty = <T, K extends keyof T>(obj: T, key: K): T[K] => {
  return obj[key];
};
const user = {
  id: 1,
  name: "John Doe",
  age: 21,
};
getProperty(user, "age");

// problem 5

interface Book {
  title: string;
  author: string;
  publishedYear: number;
}

const toggleReadStatus = (data: Book) => {
  const newData = { ...data, isRead: true };
  return newData;
};

const myBook = {
  title: "TypeScript Guide",
  author: "Jane Doe",
  publishedYear: 2024,
};

toggleReadStatus(myBook);

// problem 6

class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }
}

class Student extends Person {
  grade: string;

  constructor(name: string, age: number, grade: string) {
    super(name, age);
    this.grade = grade;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`;
  }
}

const student1 = new Student("Alice", 20, "A");

student1.getDetails();

// Porblem 7
function getIntersection(arr1: number[], arr2: number[]): number[] {
  return arr1.filter((item) => arr2.includes(item));
}

const result = getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7]);

