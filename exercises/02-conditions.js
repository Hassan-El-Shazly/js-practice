// تمرين 2: الشروط
//
// if / else if / else بتخليك تنفذ كود على حسب شرط.
// علامات المقارنة: ===  !==  >  <  >=  <=
// علامات الربط: && (و)   || (او)   ! (عكس)
//
//   if (age >= 18) { return "adult"; } else { return "minor"; }

function check(name, actual, expected) {
  const ok = actual === expected;
  console.log(`${ok ? "PASS" : "FAIL"} - ${name}` + (ok ? "" : ` (طلع: ${actual}، المطلوب: ${expected})`));
}

// 1) الدالة بترجع "even" لو الرقم زوجي و "odd" لو فردي. (تلميح: %)
function evenOrOdd(n) {
  // TODO
}

// 2) الدالة بترجع التقدير: 90 وفوق "A"، 80 وفوق "B"، 70 وفوق "C"، غير كده "F".
function grade(score) {
  // TODO
}

// 3) الدالة بترجع true لو السنة كبيسة.
// السنة كبيسة لو بتتقسم على 4 ومبتتقسمش على 100، او بتتقسم على 400.
function isLeapYear(year) {
  // TODO
}

check("evenOrOdd(4)", evenOrOdd(4), "even");
check("evenOrOdd(7)", evenOrOdd(7), "odd");
check("grade(95)", grade(95), "A");
check("grade(83)", grade(83), "B");
check("grade(70)", grade(70), "C");
check("grade(12)", grade(12), "F");
check("isLeapYear(2024)", isLeapYear(2024), true);
check("isLeapYear(1900)", isLeapYear(1900), false);
check("isLeapYear(2000)", isLeapYear(2000), true);
