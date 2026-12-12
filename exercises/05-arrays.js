// تمرين 5: الـ Arrays
//
// الـ array قايمة قيم: const nums = [4, 8, 15];
// nums[0] اول عنصر
// nums.length عدد العناصر
// nums.push(16) تضيف في الاخر
// nums.map(n => n * 2) array جديد
// nums.filter(n => n > 5) العناصر اللي بتحقق شرط
// nums.reduce((total, n) => total + n, 0) تجمع كله في قيمة واحدة
//
// الاول حاول بـ for عادي، وبعدين جرب بـ map / filter / reduce.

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

// 1) الدالة بترجع اكبر رقم في الـ array.
function biggest(nums) {
  // TODO
}

// 2) الدالة بترجع array فيه الارقام الزوجية بس.
function onlyEven(nums) {
  // TODO
}

// 3) الدالة بترجع array جديد كل رقم فيه مضروب في 2.
function doubleAll(nums) {
  // TODO
}

// 4) الدالة بترجع array من غير العناصر المتكررة. مثلا [1,2,2,3,1] ترجع [1,2,3].
function removeDuplicates(items) {
  // TODO
}

check("biggest", biggest([3, 17, 5, 9]), 17);
check("onlyEven", onlyEven([1, 2, 3, 4, 5, 6]), [2, 4, 6]);
check("doubleAll", doubleAll([1, 2, 3]), [2, 4, 6]);
check("removeDuplicates", removeDuplicates([1, 2, 2, 3, 1]), [1, 2, 3]);
