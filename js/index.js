// іменований імпорт -----------------

// import { sum as mySum, mult, PI } from "./math.js";

// console.log(mySum(1, 2));
// console.log(mult(PI, 2));

import * as MyMath from "./math.js";

console.log(MyMath.sum(MyMath.PI, 3));

// дефолтний імпорт -----------------------

import MyClass from "./math.js";
console.log(new MyClass(5));

// поєднаний варіант -------------------------

// import { default as MyTest, sum, mult, PI } from './math.js';
import MyTest, { sum as mySum, mult, PI } from "./math.js";
console.log(mult(PI, 2));
console.log(new MyTest(5));
