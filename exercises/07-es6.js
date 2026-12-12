// تمرين 7: ES6
//
// template literals: نص بعلامات ` ` وتحط جواه متغير بـ ${}
//   const name = "Hassan";
//   console.log(`اهلا ${name}`); // اهلا Hassan
//
// destructuring: تسحب قيمة من object او array على طول
//   const { name, age } = user;
//   const [first, second] = nums;
//
// spread: تفتح array او object جوه واحد جديد
//   const all = [...a, ...b];
//   const updated = { ...user, city: "Cairo" };
//
// rest: تجمع باقي القيم في array
//   function sum(...nums) {}
//
// default parameter: قيمة بتتاخد لو مفيش حاجة اتبعتت
//   function greet(name = "زائر") {}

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

// 1) الدالة بترجع "اهلا " وبعدها الاسم، باستخدام template literal.
function greet(name) {
  // TODO
}

// 2) الدالة بتاخد object فيه first و last وبترجع الاسم كامل بينهم مسافة.
// استخدم destructuring في parameters الدالة.
function fullName(person) {
  // TODO
}

// 3) الدالة بتاخد array وبترجع اول عنصرين بس، باستخدام destructuring.
// لو العنصر التاني مش موجود يرجع undefined.
function firstTwo(items) {
  // TODO
}

// 4) الدالة بترجع array جديد فيه عناصر a وبعدها عناصر b، باستخدام spread.
function merge(a, b) {
  // TODO
}

// 5) الدالة بترجع object جديد فيه بيانات user وبعدين changes فوقيها، باستخدام spread.
// يعني لو changes فيها نفس الخاصية، قيمتها هي اللي تكسب.
function updateUser(user, changes) {
  // TODO
}

// 6) الدالة بتاخد اي عدد من الارقام وبترجع مجموعهم، باستخدام rest.
function sumAll() {
  // TODO
}

// 7) الدالة بترجع "اهلا " + الاسم، ولو مفيش اسم بترجع "اهلا زائر".
function welcome(name) {
  // TODO
}

check("greet", greet("Hassan"), "اهلا Hassan");
check("fullName", fullName({ first: "Hassan", last: "Shazly" }), "Hassan Shazly");
check("firstTwo", firstTwo([10, 20, 30]), [10, 20]);
check("firstTwo one item", firstTwo([7]), [7, undefined]);
check("merge", merge([1, 2], [3, 4]), [1, 2, 3, 4]);
check("updateUser", updateUser({ name: "Hassan", city: "Cairo" }, { city: "Giza" }), { name: "Hassan", city: "Giza" });
check("sumAll", sumAll(1, 2, 3, 4), 10);
check("sumAll empty", sumAll(), 0);
check("welcome with name", welcome("Hassan"), "اهلا Hassan");
check("welcome default", welcome(), "اهلا زائر");
