// تمرين 6: الـ Objects
//
// الـ object بيجمع بيانات على شكل key: value.
//
// const student = { name: "Ali", age: 20, skills: ["HTML", "CSS"] };
// student.name // "Ali"
// student["age"] // 20
// student.city = "Cairo" // تضيف خاصية جديدة
// Object.keys(student) // array باسماء الخصائص
//
// الـ array ممكن تحتوي objects، وده شكل الداتا في اغلب المواقع.

function same(a, b) {
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, i) => same(item, b[i]));
  }
  if (a && b && typeof a === "object" && typeof b === "object") {
    const keysA = Object.keys(a).sort();
    const keysB = Object.keys(b).sort();
    return keysA.length === keysB.length && keysA.every((k, i) => k === keysB[i] && same(a[k], b[k]));
  }
  return a === b;
}

function check(name, actual, expected) {
  const ok = same(actual, expected);
  const a = JSON.stringify(actual);
  const e = JSON.stringify(expected);
  console.log(`${ok ? "PASS" : "FAIL"} - ${name}` + (ok ? "" : ` (طلع: ${a}، المطلوب: ${e})`));
}

const products = [
  { name: "Shoes", price: 800, inStock: true },
  { name: "Bag", price: 450, inStock: false },
  { name: "Belt", price: 150, inStock: true },
];

// 1) الدالة بترجع اسماء المنتجات اللي موجودة في المخزن بس.
function availableNames(list) {
  // TODO
}

// 2) الدالة بترجع مجموع اسعار كل المنتجات.
function totalPrice(list) {
  // TODO
}

// 3) الدالة بترجع المنتج الاغلى (object كامل).
function mostExpensive(list) {
  // TODO
}

// 4) الدالة بترجع object جديد فيه العدد بتاع كل حرف في النص. مثلا "aab" ترجع { a: 2, b: 1 }.
function countLetters(text) {
  // TODO
}

check("availableNames", availableNames(products), ["Shoes", "Belt"]);
check("totalPrice", totalPrice(products), 1400);
check("mostExpensive", mostExpensive(products), { name: "Shoes", price: 800, inStock: true });
check("countLetters", countLetters("aab"), { a: 2, b: 1 });
