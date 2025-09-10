// 자바스크립트 복습용
// 변수(기초) 문제
// 오늘 점심은 햄버거 5500원, 아이스크림 2000원이다.
// 오늘 점심 총 가격을 계산해서
// "오늘 점심은 000원입니다." 라고 출력해보세요.
let hamburger = 5500;
let icecream = 2000;
let total = hamburger + icecream;
console.log(`오늘 점심은 ${total.toLocaleString('ko-kr')}원입니다.`);
console.log(`오늘 점심은 ${(hamburger*icecream).toLocaleString('ko-kr')}원입니다.`);

// 문자열 문제
// 이름과 나이를 변수로 저장하세요. (예: "지수", 20)
// 결과: "저의 이름은 000이고, 나이는 00살입니다." 라고 출력하기
let user_name = '지수';
let age = 20;
console.log(`저의 이름은 ${user_name}이고, 나이는 ${age}살입니다.`);
// "안녕하세요" 와 "저는 지수입니다" 를 합쳐서 하나의 문자열로 만들어 출력하세요.
let hi = '안녕하세요';
let greeting = '저는 지수입니다'
console.log(`${hi+greeting}`); // 빈칸은 생기지 않음 -> 붙어서 사용이 됨 -> 공백은 ''을 사용해주면 좋음
console.log(`${hi} ${greeting}`);
console.log(hi + " " + greeting);

// 좋아하는 과일 3개를 배열에 넣으세요.
// 배열 이름: fruits
// 결과: 배열 전체 출력하기
let fruits = ['사과', '자두', '귤'];
console.log(fruits);
// fruits 배열에서 첫 번째 과일과 세 번째 과일만 출력하세요.
console.log(fruits[0], fruits[2]);
// fruits 배열에서 자두만 출력하세요.
console.log(fruits[1]);
// fruits 배열의 두 번째 과일을 "바나나"로 바꾸고 전체 배열 출력하기
fruits = ['사과', '바나나', '귤']; // 전체 배열을 다 입력해야하는 불편함이 생김
fruits[1] = '배' // 두번째만 고치도 출력되기떄문
console.log(fruits);

// 친구 이름 4명을 배열에 넣으세요.
// 배열 이름: friends
// 결과: "내 친구는 000, 000, 000, 000 입니다." 라고 출력하기
let frideds = ['김정한', '윤승아', '이수정', '이찬영'];
console.log('내 친구는' ,frideds, '입니다.');
console.log(`내 친구는 ${frideds}입니다.`);
console.log(`내 친구는 ${frideds.join(', ')} 입니다.`); // 띄어쓰기와 ,만 들어감 (join->구분자)

// 배열에 새로운 요소를 추가해보세요.
// 시작: let fruits = ['사과', '바나나'];
// '귤'을 배열 마지막에 추가하고 전체 출력하기
let fruits1 = ['사과', '바나나'];
console.log(fruits1.push('귤')); // 배열길이 3인데 콘솔에는 그냥 전체배열이 나옴
//fruits1.push('귤'); 
console.log(fruits1);
//push-> 마지막에 추가하는 요소
console.log('------------------------------------');
// 배열에서 마지막 요소를 제거해보세요.
// 시작: let animals = ['강아지', '고양이', '햄스터'];
// 마지막 요소를 제거하고 전체 출력하기
let animals = ['강아지', '고양이', '햄스터'];
animals.pop('햄스터');
console.log(animals);
//pop-> 마지막 요소를 제거
console.log('------------------------------------');
// 배열 맨 앞에 새로운 요소를 추가해보세요.
// 시작: let colors = ['빨강', '파랑'];
// '노랑'을 맨 앞에 추가하고 전체 출력하기
let color = ['빨강', '파랑'];
color.unshift('노랑');
console.log(color);
// unshift-> 맨 앞에 새로운 요소 추가
console.log('------------------------------------');
// 배열 맨 앞 요소를 제거해보세요.
// 시작: let sports = ['야구', '축구', '농구'];
// 맨 앞 요소 제거 후 전체 출력하기
let sports = ['야구', '축구', '농구'];
sports.shift('야구');
console.log(sports);
// shift-> 맨 앞 요소 제거
console.log('------------------------------------');
// 좋아하는 음식 3개를 배열에 넣으세요.
// 배열 이름: foods
// 출력: "내가 좋아하는 음식은 ○○, ○○, ○○ 입니다."
// (힌트: join() 사용하기)
let foods = ['떡볶이', '김치찌개', '삼겹살'];
console.log(`내가 좋아하는 음식은 ${foods.join(',')}입니다`);
console.log('내가 좋아하는 음식은 ' + foods.join(',') + '입니다');
console.log('------------------------------------');
/*
1. 이름과 나이를 변수에 저장하세요. (예: "지수", 20)
2. 좋아하는 음식 3개를 배열에 저장하세요. (예: ['떡볶이', '김치찌개', '삼겹살'])
3. 새로운 음식 하나를 배열 맨 뒤에 추가하세요.
4. 첫 번째 음식은 배열에서 제거하세요.
5. 배열의 모든 음식을 하나의 문자열로 합쳐서
"저의 이름은 000이고, 나이는 00살입니다. 제가 좋아하는 음식은 ○○, ○○, ○○ 입니다." 
라고 출력하세요.
*/
let user_my_name = '지수';
let user_my_age = 20;
let favorite = ['떡볶이', '라볶이', '마라탕']
favorite.push('감자탕'); // 새 음식 추가
//favorite.shift('떡볶이'); // 항상 맨 앞에 있는게 제거되기때문에 빈칸으로 작성해도 됨.
favorite.shift('');
console.log(`저의 이름은 ${user_my_name}이고, 나이는${user_my_age}살입니다.`+`제가 좋아하는 음식은 ${favorite}`);
console.log('------------------------------------');

// 1) 두 변수 a=10, b=3 을 선언하고
// 덧셈, 뺄셈, 곱셈, 나눗셈, 나머지 연산 결과를 각각 출력하세요.
a = 10;
b = 3;
total = a+b;
console.log(total);
console.log(a-b);
console.log(a*b);
console.log(a%b);
console.log('------------------------------------');
// 2) 변수 x=5, y=2를 선언하고
// x와 y를 비교하여 x가 y보다 큰지 작은지, 같은지 출력하는 조건문(if) 작성
//x = 5;
//y = 2;
//const comparison = if(in);
//console.log();
console.log('------------------------------------');
// 1) let num = 10; 을 선언하고
// num++ 와 ++num 의 차이를 콘솔로 확인하세요.
let num = 10;
num++ // 11
console.log(num); //11
++num // 11->12 증가했고 12에서 13으로 증가
console.log(++num); //13
console.log('------------------------------------');
// 2) let score = 50;
// score += 10; score -= 5; score *= 2; score /= 5;
// 각 단계별로 score 값을 출력하여 연산이 어떻게 되는지 확인하세요.
let score = 50;
score += 10;
console.log(score); // 값:60
score -= 5;
console.log(score); // 55
score *= 2;
console.log(score); // 110
score /= 5;
console.log(score); // 22
console.log('------------------------------------');
