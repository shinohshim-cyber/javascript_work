//  함수 (function으로 정의)
//  function 함수이름(매개변수) {
//    return; 돌려줄 값이 있을 경우
//}


//  number를 받아서 10을 곱하고 2로 나눈 나머지를 출력
//  함수를 정의
function calculate(number){
  console.log((number*10)%2)
}
//  함수를 호출해서 실행 함.
calculate(20)

//  두 수 x, y 를 받아서 두 수를 곱하는 함수를 만들고 호출
function multiply(x, y){
  console.log(x*y)
}
multiply(2,3)

//  default 파라미터
//  두 수를 받아서 빼는 함수 : minus(x, y)
//  y 값이 주어지지 않을 경우 : y = 1
function minus(x, y=1){
  console.log(x-y)
}
minus(10)
minus(10, 2)

//  리턴값이 있는 경우
function divice(x, y){
  return x/y
}
let result = divice(10, 3)
console.log(result)

