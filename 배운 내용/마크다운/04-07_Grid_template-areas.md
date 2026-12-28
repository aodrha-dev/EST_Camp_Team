# 04-07. Grid 5> grid-template-areas, grid-area (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/5> grid-template-areas, grid-area/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/5> grid-template-areas, grid-area/index.html` — 화면 뼈대

## HTML
```html
    <div class="grid container">
        <div class="box1">a</div>
        <div class="box2">b</div>
        <div class="box3">c</div>
        <div class="box4">d</div>
        <div class="box5">e</div>
    </div>
```

## CSS (주석까지 그대로)
```css
.grid {
    display: grid;
    width: 500px;
    height: 500px;

    grid-template: 3fr 1fr 2fr / repeat(3, 1fr);

    /* 
        < grid-template-areas >

    - grid-row, grid-column 과 같이 행라인 번호와 열라인 번호를 대신하여 좀 더
      직관적인 문자열 형태의 명칭으로 각각의 셀을 행과 열로 나열하여 표현.
      단, 셀의 명칭은 숫자형식은 불가함에 주의.
      grid-template-areas 를 이용한 요소간 교차 병합 불가.


        < 형식 >

    - 문자열 구분자("") 이용하여 하나의 행을 표현 구분하고, 문자열 내 공백을
      이용하여 열들을 구분.
      개행은 코드 표현상의 시각적 편의를 위한 것일뿐, 행들을 구분하는 척도는
      문자열 구분자("")임에 주의.

    ※ .(Period) : 빈 셀을 표현하는 특수문자.
    
    */
    grid-template-areas:
        "a b b"
        "a c ."
        "d d e";
}

.box1 {

    /* 
        < grid-area >

    - grid-template-areas 에 정의된 개별 셀들의 명칭을 각 아이템에 grid-area
      속성을 이용하여 할당.
    */
    grid-area: a;
}

.box2 {
    grid-area: b;
}

.box3 {
    grid-area: c;
}

.box4 {
    grid-area: d;
}

.box5 {
    grid-area: e;
}
```

## 풀이
- 따옴표 한 쌍이 **한 행**, 따옴표 안 공백이 **열** 구분이다. 줄바꿈은 보기 좋으라고 한 것일 뿐이다.
- 같은 이름을 이어 쓰면 병합된다. `.` 은 빈 칸.
- 아이템에는 `grid-area: a` 처럼 이름만 준다. 따옴표를 붙이지 않는다.

```
a b b      a 는 세로 두 칸, b 는 가로 두 칸
a c .      오른쪽 끝은 빈 칸
d d e      d 는 가로 두 칸
```

## 강사 주의점
- 칸 이름은 숫자로 지을 수 없다.
- 이 방법으로는 아이템끼리 겹치게 할 수 없다 → 겹치려면 04-08.
- (보충 · 수업 자료에 없음) `grid-template` 은 `grid-template-areas` 를 초기화하므로, 수업 코드처럼 `grid-template` **아래에** `grid-template-areas` 를 적어야 한다.
- (보충 · 수업 자료에 없음) 같은 이름은 사각형을 이루어야 하고, 행마다 칸 수가 같아야 한다. 아니면 선언 전체가 무시된다.
