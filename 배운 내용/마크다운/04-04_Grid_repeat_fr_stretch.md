# 04-04. Grid 2> repeat 함수와 fr, Stretch 특성 (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/2> repeat 함수와 fr(Fraction) 및 아이템 높이에 대한 Stretch 특성/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/2> repeat 함수와 fr(Fraction) 및 아이템 높이에 대한 Stretch 특성/index.html` — 화면 뼈대

## CSS (주석까지 그대로)
```css
/* 1. repeat 함수 */

.container1 {
    grid-template: 50px 50px / 200px 200px 200px 200px 200px;
}

.container2 {

    /* 
        < repeat 함수 >

    - repeat 함수를 통해 연속적이고 반복적인 값을 축약.


    형식    :    repeat( 반복할 행 또는 열의 횟수, 반복할 행 또는 열의 크기 )

    */
    grid-template: repeat(2, 100px) repeat(3, 50px) / repeat(2, 300px);
}

/* ============================================================================ */
/* 2. fr(Fraction) */

.container3 {

    /* 
        < fr(Fraction) >                                                              - fraction : 부분

    - Grid 레이아웃에서 아이템들의 행 또는 열방향에 대한 상대적 비율 단위.
    */
    grid-template: repeat(2, 50px) / 3fr repeat(3, 1fr) 2fr;
}

/* ============================================================================ */
/* 3. stretch */

.container4 {
    grid-template-columns: repeat(2, 1fr);

    /* 
        Grid 의 아이템들은 부모 컨테이너에 높이를 지정하지 않는 경우 아이템이
        갖는 컨텐트 만큼만 높이를 차지하지만, 부모 컨테이너에 높이를 지정하는 경우
        아이템들에 별도의 높이를 지정하지 않아도 Flex 의 스트레치 특성과 같이
        부모 컨테이너의 높이에 맞추어 늘어나는 특성을 가짐.
    */
    /* height: 500px; */
}

/* ============================================================================ */
/* 4. 컨테이너의 높이가 결정되지 않은 상태에서의 fr */

/* 
    아이템의 높이가 결정된 대상을 기준으로 상대적 비율이 결정.
*/
.container5 {
    grid-template-rows: 1fr 2fr 7fr;
}

.box1 {
    /* height: 50px; */
}
```

HTML 은 `<div class="grid container1">` 안에 `box1` ~ `box10` (4번은 6개, 5번은 3개)을 넣은 것이 전부다.

## 문법 풀이
| 쓴 것 | 뜻 |
|---|---|
| `repeat(횟수, 크기)` | 같은 크기를 되풀이해 적는 축약 |
| `repeat(2, 100px) repeat(3, 50px) / repeat(2, 300px)` | 행 100 100 50 50 50, 열 300 300. `repeat` 는 여러 번 이어 쓸 수 있다 |
| `fr` (fraction, 부분) | 남는 공간에 대한 상대 비율 단위 |
| `3fr repeat(3, 1fr) 2fr` | 열 5개를 3 : 1 : 1 : 1 : 2 로 |

## 높이와 stretch (강사 주석)
- 컨테이너 높이를 정하지 않으면 아이템은 내용만큼만 높다.
- 컨테이너 높이를 정하면(`/* height: 500px; */` 를 풀면) 아이템이 Flex 의 stretch 처럼 그 높이에 맞춰 늘어난다.
- 높이가 정해지지 않은 컨테이너에서 행을 `1fr 2fr 7fr` 로 나누면 **높이가 정해진 아이템을 기준으로** 비율이 결정된다.
  - 그대로 두면 크롬에서 18px · 36px · 126px (글 한 줄 높이 18px 이 1fr).
  - `.box1` 의 `/* height: 50px; */` 를 풀면 1fr 이 50px 이 되어 50 · 100 · 350px 이 된다 (계산값).

## 주의
- 주석 처리된 `height` 두 곳은 직접 풀어 보며 익히라는 실습용이다.
- `.box1` 은 모든 컨테이너가 함께 쓰는 클래스라, 풀면 위쪽 예제도 같이 변한다.
- `.container4` 의 열은 `repeat(2, 1fr)` — 반반 나누기의 기본형.
