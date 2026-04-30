// var 타입을 왜 사용을 자제해야하는지?
// 변수 호이스팅이 생겨서 나중에 선언해도 오류 발생하지 않음
console.log(name); // undefined 출력 -> 오류 발생하지 않음
var name = '김형민'
//  let과 const는 사용전에 먼저 선언되고 초기화 되어야 함.
let hong = '홍길동'
console.log(hong)

//  NaN (Not a Number - 숫자 변환 실패)
let temp = '안유진'
console.log(+temp)