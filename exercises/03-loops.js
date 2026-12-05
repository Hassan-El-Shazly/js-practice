// تمرين 3: اللوبات
//
// for بتكرر كود عدد معروف من المرات:
//   for (let i = 0; i < 5; i++) { console.log(i); }
// while بتكرر طول ما الشرط true:
//   while (n > 0) { n--; }
// خلي بالك من اللوب اللي مبتخلصش.

function check(name, actual, expected) {
  const ok = actual === expected;
  console.log(`${ok ? "PASS" : "FAIL"} - ${name}` + (ok ? "" : ` (طلع: ${actual}، المطلوب: ${expected})`));
}

// 1) الدالة بترجع مجموع الارقام من 1 لحد n.
function sumTo(n) {
  // TODO
}

// 2) الدالة بترجع مضروب n. مثلا factorial(5) = 5*4*3*2*1 = 120. (factorial(0) = 1)
function factorial(n) {
  // TODO
}

// 3) الدالة بترجع النص مقلوب. مثلا "abc" ترجع "cba". (جرب for من الاخر)
function reverseText(text) {
  // TODO
}

// 4) الدالة بترجع عدد الحروف المتحركة a e i o u في النص الانجليزي.
function countVowels(text) {
  // TODO
}

check("sumTo(5)", sumTo(5), 15);
check("sumTo(100)", sumTo(100), 5050);
check("factorial(5)", factorial(5), 120);
check("factorial(0)", factorial(0), 1);
check("reverseText('abc')", reverseText("abc"), "cba");
check("reverseText('')", reverseText(""), "");
check("countVowels('hello world')", countVowels("hello world"), 3);
