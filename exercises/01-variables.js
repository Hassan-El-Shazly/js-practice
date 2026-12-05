// تمرين 1: المتغيرات وأنواع البيانات
//
// let  : متغير ممكن قيمته تتغير.
// const: متغير قيمته ثابتة، مينفعش تتغير بعد ما تتحط.
// الأنواع الأساسية: string (نص)، number (رقم)، boolean (true / false).
// typeof بيقولك نوع القيمة.
//
//   let age = 22;
//   const city = "Cairo";
//   console.log(typeof age); // "number"

function check(name, actual, expected) {
  const ok = actual === expected;
  console.log(`${ok ? "PASS" : "FAIL"} - ${name}` + (ok ? "" : ` (طلع: ${actual}، المطلوب: ${expected})`));
}

// 1) اعمل متغير const اسمه firstName وحط فيه اسمك كنص.
// TODO
const firstName = undefined;

// 2) اعمل متغير let اسمه score قيمته 10، وبعدين زوده 5.
// TODO
let score = undefined;

// 3) اعمل متغير isStudent قيمته boolean.
// TODO
const isStudent = undefined;

// 4) اعمل متغير fullText يجمع firstName + " is learning JS" (استخدم + او template string).
// TODO
const fullText = undefined;

check("firstName is a string", typeof firstName, "string");
check("score is 15", score, 15);
check("isStudent is a boolean", typeof isStudent, "boolean");
check("fullText ends with the sentence", typeof fullText === "string" && fullText.endsWith(" is learning JS"), true);
