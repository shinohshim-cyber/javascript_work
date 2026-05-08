//  Promise : 이 작업이 마무리 되면 결과를 꼭 돌려줄께!
//  resolve : 함수.. 성공하면 then으로 결과를 넘겨줌
//  reject : 함수.. 실패하면 catch으로 결과를 넘겨줌
//const myPromise = new Promise(function(resolve, reject) {
const myPromise = new Promise((resolve, reject) => {
  setTimeout(()=>{
    const text = prompt('따봉을 입력해줘!! 선물줄께!')
    if(text === '따봉'){
      //  resolve()를 호출해서 then()으로 결과 보냄
      resolve('👍')
    } else {
      //  reject()를 호출해서 catch()으로 결과 보냄
      resolve('따봉이 아니잖아')
    }
  }, 2000);
})

myPromise
.then((result) => {
  console.log(`Promise 결과 : ${result}`)
})
.catch((err) => {
  console.log(`Promise 결과 : ${err}`)
})
.finally(() => {
  console.log('끝~~~')
})