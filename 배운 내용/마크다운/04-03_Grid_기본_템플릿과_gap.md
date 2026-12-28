# 04-03. Grid 1> grid-template-columns(rows), grid-template, gap (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/1> grid-template-columns(rows),grid-template,column(row)-gap, gap/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/1> grid-template-columns(rows),grid-template,column(row)-gap, gap/index.html` — 화면 뼈대

## 개념 (강사 주석)
- Grid 는 "Flexbox 의 발전 형태로 테이블과 같이 **행과 열을 기준으로 하는 2차원** 형태의 레이아웃을 설계 가능한 모델".
- 컨테이너에 `display: grid` 를 준다. 주석에는 `display: inline-grid` 도 있으나 코드에는 쓰지 않았다.
- 열을 정하지 않으면 아이템이 블록이든 인라인이든 **기본 1열**로 놓인다 (HTML 주석, 4번 예제).

## HTML
1 ~ 3번은 클래스만 `container1` ~ `container3` 으로 다르고 모양이 같다.
```html
  <h2>1. grid-template-columns(rows)</h2>
  <div class="grid container1">
    <div class="box1">1</div>
    <div class="box2">2</div>
    <div class="box3">3</div>
    <div class="box4">4</div>
    <div class="box5">5</div>
    <div class="box6">6</div>
  </div>
  <hr>
```
```html
  <!-- 
    grid-template-columns 을 별도로 설정하지 않는 경우에는 아이템이
    블럭 또는 인라인에 상관없이 디폴트 1열로 인식되어 처리.
  -->
  <h2>4. No grid-template-columns</h2>
  <div class="grid container4">
    <span class="box1">1</span>
    <span class="box2">2</span>
    <span class="box3">3</span>
    <span class="box4">4</span>
    <span class="box5">5</span>
    <span class="box6">6</span>
  </div>
```

## CSS (주석까지 그대로)
```css
.grid div {
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
}

.grid {
    display: grid;
}

/* 
    < Grid >

- Flexbox 의 발전 형태로 테이블과 같이 행과 열을 기준으로 하는 2차원 형태의
  레이아웃을 설계 가능한 모델. ( display: grid,  display: inline-grid )
*/

/* ============================================================================ */
/* 1. grid-template-columns(rows) */
.container1 {


    /* 
        < grid-template-columns >

    - 개별 열에 대한 너비를 지정.

    =============================================================================

        < grid-template-rows >

    - 개별 행에 대한 높이를 지정.
    

    ※ auto : 너비나 높이를 자동으로 컨텐트의 크기에 맞추거나 남는 공간에
              대해서 자동으로 확장.

    */
    grid-template-columns: 100px auto 100px;
    grid-template-rows: 100px 100px;
}

.container1:hover {
    grid-template-columns: 200px 300px;
    grid-template-rows: 50px 50px 50px;
}

/* ============================================================================ */
/* 2. grid-template */

.container2 {

    /* 
        < grid-template >

    - 행과 열에 대한 각각의 높이와 너비를 동시에 지정.

    형식    :     grid-template : [ grid-template-rows ] / [ grid-template-columns ]
    */
    grid-template: 100px 50px 50px / auto 100px;
}

/* ============================================================================ */
/* 3. column(rows)-gap, gap */

.container3 {
    grid-template-columns: 100px auto 100px;
    grid-template-rows: 100px 100px;

    /* 
        < column-gap >

    - 열 사이의 간격을 지정.

    ============================================================================

        < row-gap >

    - 행 사이의 간격을 지정.

    */
    column-gap: 5px;
    row-gap: 5px;
}

.container3:hover {

    /* 
        < gap >

    - 행 사이와 열 사이의 간격을 동시 지정.

    ※ normal : column-gap, row-gap, gap 속성의 디폴트 값.
    */
    gap: normal;
}
```

## 문법 풀이
| 속성 | 쓴 값 | 뜻 |
|---|---|---|
| `display` | `grid` | 자식을 격자에 놓는다 |
| `grid-template-columns` | `100px auto 100px` | 열 3개. 양옆 100px, 가운데는 남는 만큼 |
| `grid-template-rows` | `100px 100px` | 행 2개, 각 100px |
| `grid-template` | `100px 50px 50px / auto 100px` | **행 / 열** 순서. 행 3개, 열 2개 |
| `column-gap` · `row-gap` | `5px` | 열 사이 · 행 사이 간격 |
| `gap` | `normal` | 둘을 한 번에. `normal` 이 기본값(간격 없음) |
| `auto` | | 내용 크기에 맞추거나 남는 공간을 차지 |

- `:hover` 에서 템플릿을 바꿔(3열 → 2열 `200px 300px`) 격자가 다시 짜이는 것을 보여 준다.
- 격자 아이템 안의 글자를 가운데 놓으려고 `.grid div` 에 다시 `display: flex; justify-content: center; align-items: center;` 를 준다. **Grid 로 판을 짜고, 칸 안은 Flex 로 가운데** — 수업 Grid 예제 대부분이 쓰는 방식이다.

## 주의
- `grid-template` 은 행이 먼저, 열이 나중이다.
- 4번 예제의 아이템은 `span` 이라 `.grid div` 규칙(흰 글자 · 가운데)이 걸리지 않는다.
