// تمرين 4: الدوال
//
// الدالة كود متجمع تقدر تنده عليه اكتر من مرة.
// بتاخد parameters وبترجع قيمة بـ return.
//
//   function add(a, b) { return a + b; }
//   const add2 = (a, b) => a + b;   // arrow function
//
// لو مفيش return الدالة بترجع undefined.

function check(name, actual, expected) {
  const ok = actual === expected;
  console.log(`${ok ? "PASS" : "FAIL"} - ${name}` + (ok ? "" : ` (طلع: ${actual}، المطلوب: ${expected})`));
}

// 1) الدالة بترجع اكبر رقم من اتنين (من غير Math.max).
function maxOfTwo(a, b) {
  // TODO
}

// 2) الدالة بتحول درجة الحرارة من سيلزيوس لفهرنهايت: C * 9 / 5 + 32
function toFahrenheit(c) {
  // TODO
}

// 3) الدالة بترجع true لو النص بيتقري زي بعضه من الاتجاهين. مثلا "level".
function isPalindrome(text) {
  // TODO
}

// 4) اكتب الدالة دي كـ arrow function: بتربع الرقم.
// TODO
const square = undefined;

check("maxOfTwo(3, 9)", maxOfTwo(3, 9), 9);
check("maxOfTwo(-1, -5)", maxOfTwo(-1, -5), -1);
check("toFahrenheit(0)", toFahrenheit(0), 32);
check("toFahrenheit(100)", toFahrenheit(100), 212);
check("isPalindrome('level')", isPalindrome("level"), true);
check("isPalindrome('hello')", isPalindrome("hello"), false);
check("square(6)", typeof square === "function" ? square(6) : undefined, 36);
