// == : 값만 비교
// ==== : 값과 타입두 개 비교
console.log(5 == '5')   // true
console.log(5 === '5')  // false
console.log(5 !== '5')  // true
console.log(3 >= 5)     // false

// 삼항 연산
console.log(10 > 0? '크다' : '작다')

// 단축평가(***)
console.log(true || '아이브') // true
console.log(true && '아이브') // 아이브
console.log(false || '아이브') // 아이브
console.log(false && '아이브') // false

let x = (3 > 4);
console.log(x)
console.log(x || '작다')
console.log(true && true && '뉴진스') // 뉴진스
console.log(true && false && '뉴진스') // false

//  값이 없으면 기본값 사용
//  문자열이 비어 있으면 false
let input = '';
const userName = input || '익명';
console.log(userName) // 익명

//  널 병합 연산자
console.log('-----------------------')
let name;
console.log(name)
//  ?? : name이 null or undefined이 아니면 출력, 널이면 다음 것 출력
name = name ?? '안유진';
console.log(name)