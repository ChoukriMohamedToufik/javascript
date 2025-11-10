//=============================
// String Manipulation Functions
//=============================

// 1. Reverse a String
function reverseStr(str) {
   return str.split("").reverse().join("");
}

// 2. Count Characters
function count(str) {
    return str.length;
}

// 3. Capitalize Words
function capit(s) {
    return s
        .split(" ")
        .map(el => el.charAt(0).toUpperCase() + el.slice(1))
        .join(" ");
}

console.log(capit("hello world")); // Hello World



//=============================
// Array Functions
//=============================

// 1. Find Maximum
function max(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

// 2. Find Minimum
function min(arr) {
    let min = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
        }
    }
    return min;
}

// 3. Sum of Array
function sum(arr) {
    let total = 0;
    for (let i = 0; i < arr.length; i++) {
        total += arr[i];
    }
    return total;
}

// 4. Filter Array (greater than condition)
function Filter(arr, condition) {
    let TAB = [];
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > condition) {
            TAB.push(arr[i]);
        }
    }
    return TAB;
}

console.log(Filter([1, 5, 9, 7, 6], 5)); // [9,7,6]



//=============================
// Mathematical Functions
//=============================

// 1. Factorial
function Factorial(n) {
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) {
        res *= i;
    }
    return res;
}
console.log(Factorial(4)); // 24

// 2. Prime Number Check
function Prime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) { 
        if (n % i === 0) {
            return false;
        }
    }
    return true;
}
console.log(Prime(3)); // true
console.log(Prime(4)); // false

// 3. Fibonacci Sequence
function Fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    let arr = [0, 1];
    for (let i = 2; i < n; i++) {
        arr.push(arr[i - 1] + arr[i - 2]);
    }
    return arr;
}
console.log(Fibonacci(9)); // [0,1,1,2,3,5,8,13,21]
