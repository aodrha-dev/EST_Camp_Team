# 04-05. Grid 3> grid-column(row)-start(end), span 과 통합 지정 (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/3> grid-colume(row)-start(end), span/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/3> grid-colume(row)-start(end), span/index.html` — 화면 뼈대
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/3> grid-colume(row)-start(end), span/grid-colume(row) 에서의 start 와 end 의 통합 지정/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/3> grid-colume(row)-start(end), span/grid-colume(row) 에서의 start 와 end 의 통합 지정/index.html` — 화면 뼈대

폴더 · 제목의 `grid-colume` 은 `grid-column` 의 오타다. 속성은 반드시 `grid-column` 으로 쓴다.

**중요:** 이 두 파일의 `grid-column` · `grid-row` 계열 코드는 **모두 주석 처리**되어 있다(하나씩 풀어 보는 실습). 살아 있는 코드로는 04-06 (`grid-column`)과 04-07 · 04-08 (`grid-area`)에 나온다. `grid-row` 와 `-start` / `-end` 풀어 쓰기는 바탕화면 자료에서 주석에만 있다. `grid-row` 와 숫자 꼴 `grid-column` 은 강사의 21차 풀이에 실제 코드로 나온다 → [08-01](08-01_강사_예제_풀이.md).

주석이 말하는 엑셀 파일 `5_CSS(Cascading_Style_Sheet)-11_Layout-4_Grid-3_grid-colume,grid-row_span` 은 자료 폴더에 없다.

## HTML
```html
    <div class="grid container">
        <div class="box1">1</div>
        <div class="box2">2</div>
        <div class="box3">3</div>
        <div class="box4">4</div>
        <div class="box5">5</div>
        <div class="box6">6</div>
        <div class="box7">7</div>
        <div class="box8">8</div>
        <div class="box9">9</div>
        <div class="box10">10</div>
    </div>
```

## CSS (주석까지 그대로)
```css
.container {
    height: 500px;
    display: grid;

    /*
        < 7 행 3열 구조의 그리드 레이아웃 >
    */
    grid-template: 1fr repeat(2, 2fr) repeat(4, 1fr) / repeat(2, 1fr) 2fr;
}

.box1 {
    /* 
        - 4개의 Column Line Number 8개의 Row Line Number 로 레이아웃 구성.

    ※ 엑셀 파일 참조 - 5_CSS(Cascading_Style_Sheet)-11_Layout-4_Grid-3_grid-colume,grid-row_span

    ===============================================================================================

        < grid-column-start, grid-column-end >

    - 병합할 열들에 대한 시작 Column Line Number 와 종료 Column Line Number 지정.

        ※ 병합은 그리드 개별 요소에 대하여 사각형 형태로만 병합 가능하며 교차 병합을 위해서는
           교차되는 아이템간 grid-row 나 grid-column 를 하나라도 생략해서는 안되며 모두 설정
           해야만 가능.
           따라서 grid-area 속성을 이용하면 속성 하나로 요소간 교차 병합 가능.
    */
    /* grid-column-start: 1;
    grid-column-end: 4; */
}

.box2 {
    /* 
        < grid-row-start, grid-row-end >

    - 병합할 행들에 대한 시작 Row Line Number 와 종료 Row Line Number 지정.
    */
    /* grid-row-start: 2;
    grid-row-end: 4; */
}

.box3,
.box4 {
    /* grid-column-start: 2;
    grid-column-end: 4; */
}

.box5 {
    /* grid-column-start: 1;
    grid-column-end: 3; */
}

.box6 {
    /* 
        grid-column-start, grid-column-end 생략 시 디폴트로 하나의 셀 영역만 지정됨으로써,
        아래의 경우, grid-column-start, grid-column-end 지정 불필요.
    */

    /* grid-column-start: 3;
    grid-column-end: 4; */
}

.box7 {
    /* 
        < grid-column, grid-row >

    - grid-column-start, grid-column-end, grid-row-start, grid-row-end 의 축약 속성.


        < 형식 >

    속성명 : start_Num / end_Num
    */
    /* grid-column: 1 / 4; */
}

.box8 {
    /* 
        < span >

    - 병합할 행 또는 열 갯수를 지정.
      시작 번호 생략 시 해당 아이템이 속한 라인 넘버를 기준으로 병합.

      하기 코드는 하나의 셀만 병합하므로 불필요.
    */
    /* grid-column: 1 / span 1; */
}

.box9 {
    /* grid-column: 2 / span 2; */
    /* grid-column: span 2; */
}

.box10 {
    /*
        < 음수 라인 번호 >

    - 라인 번호를 끝에서 부터 카운팅.
    */
    /* grid-column: 1 / -1; */
}
```

## 개념: 라인 번호
- 칸 번호가 아니라 **칸을 나누는 선 번호**를 적는다. 3열이면 세로선은 1 2 3 4, 7행이면 가로선은 1 ~ 8.
- `grid-column: 1 / 4` = 1번 선부터 4번 선까지 = 세 칸.

| 쓰는 법 | 뜻 |
|---|---|
| `grid-column-start: 1; grid-column-end: 4;` | 시작 선 · 끝 선을 따로 |
| `grid-column: 1 / 4` | 위의 축약 |
| `grid-row: 2 / 4` | 행 방향도 같다 |
| `grid-column: 2 / span 2` | 2번 선에서 시작해 두 칸 |
| `grid-column: span 2` | 시작을 생략하면 원래 놓일 자리부터 두 칸 |
| `grid-column: 1 / -1` | 음수는 끝에서부터 센다. 처음부터 끝까지 |

## 통합 지정: 한 칸만 가리키는 네 가지 (3b 파일)
```css
.container1 div {

    /* 
        하기 코드는 모두 동일한 의미의 코드. 
    */

    /* grid-row: 1 / 2; */
    /* grid-row: 1 / span 1; */
    /* grid-row: 1 / 1; */
    /* grid-row: 1; */
}
```

`1 / 2` · `1 / span 1` · `1 / 1` · `1` 이 **모두 같은 뜻**(1번 행 한 칸)이라는 것이 이 파일의 전부다. 2번 · 3번 행, 1번 · 3번 열도 같은 식으로 되풀이하고, `container1`(템플릿 없음)과 `container2`(7행 3열)에서 견주게 한다. `.container1 div` 처럼 모든 아이템에 주면 전부 같은 칸을 향해 간다.

## 강사 주의점
- 병합은 **사각형 모양으로만** 된다.
- 아이템끼리 겹치게(교차 병합) 하려면 `grid-row` 와 `grid-column` 을 **둘 다** 적어야 한다. `grid-area` 하나로도 된다 → 04-08.
- `-start` / `-end` 를 생략하면 한 칸만 차지한다. 한 칸짜리는 굳이 적지 않는다.
