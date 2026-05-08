let ive = {
  name: '장원영',
  group: 'IVE',
  dance: function() {
    return '장원영이 춤을 춥니다.'
  }
}

//  값으로 접근
console.log(ive.name);  //  . (클래스 구분자)
console.log(ive['group']) //  대괄호 표기법

//  변수로 키 접근
const key = 'name'
console.log('------------------------')
console.log(ive[key]);

//  메소드 호출
console.log(ive.dance());

//  추가 / 수정 / 삭제
//  1. 수정
console.log('------------------------')
ive.name = '안유진'
console.log(ive.name);
//  Object에 
ive.position = '센터';
console.log('------------------------')
console.log(ive)

//  삭제
console.log('------------------------')
delete ive.position
console.log(ive)

//  단축 프로퍼티
const name = '민지';
//  오브젝트 만들기
//  키와 변수의 값이 같으면 단축이 가능하다.
const minji = {
  name, //  단축표현
  //  name : name
  //  name : '민지'
}
console.log(minji);

//  복사는 무조건 ... 쓴다.
const ive2 = {...ive};  //  깊은 복사
console.log('------------------------')
ive2.name = '이서';
console.log(`ive : ${Object.values(ive)}`);
console.log(`ive2 : ${Object.values(ive2)}`);
console.log('------------------------')

