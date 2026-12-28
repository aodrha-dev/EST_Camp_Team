# 04-08. Grid 6> grid-area 를 이용한 행열 교차 병합 (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/6> grid-area 를 이용한 행열 교차 병합/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/6> grid-area 를 이용한 행열 교차 병합/index.html` — 화면 뼈대

5 × 5 격자(한 칸 100px) 위에 색 상자 네 개를 **겹쳐** 놓는다.

## HTML
```html
    <div class="grid container">
        <div class="box1"></div>
        <div class="box2"></div>
        <div class="box3"></div>
        <div class="box4"></div>
    </div>
```

## CSS (주석까지 그대로)
```css
.grid {
    display: grid;
    width: 500px;
    height: 500px;

    grid-template: repeat(5, 1fr) / repeat(5, 1fr);
}

.box1 {
    background-color: cadetblue;

    /* 
        < grid-area 를 이용한 행열 교차 병합 형식 >

        grid-area : grid-row-start / grid-column-start / grid-row-end / grid-column-end ;
    */
    grid-area: 1 / 1 / -1 / -1;
    z-index: -2;
}

.box2 {
    background-color: yellow;

    grid-area: 1 / 2 / 3 / span 2;
}

.box3 {
    background-color: dodgerblue;

    grid-area: 2 / 1 / span 2 / span 2;
}

.box4 {
    background-color: lightgreen;

    grid-area: 2 / 2 / span 3 / span 3;
    z-index: -1;
}
```

## 풀이
형식: `grid-area: 행 시작 / 열 시작 / 행 끝 / 열 끝`

| 상자 | 값 | 차지하는 칸 | 잰 크기 |
|---|---|---|---|
| box1 | `1 / 1 / -1 / -1` | 전체 | 500 × 500 |
| box2 | `1 / 2 / 3 / span 2` | 1~2행, 2~3열 | 200 × 200 |
| box3 | `2 / 1 / span 2 / span 2` | 2~3행, 1~2열 | 200 × 200 |
| box4 | `2 / 2 / span 3 / span 3` | 2~4행, 2~4열 | 300 × 300 |

- 겹칠 때 앞뒤는 `z-index` 로 정한다. box1 이 `-2`(맨 뒤), box4 가 `-1`, box2 와 box3 은 지정이 없어 뒤에 쓴 box3 이 위.
- **격자 아이템은 `position` 없이도 `z-index` 가 먹는다** (보충 · 수업 자료에 없음 — 수업 코드는 실제로 `position` 없이 쓰고 있다).
- 순서가 "위 · 왼쪽 · 아래 · 오른쪽"이라 `margin` 순서(위 · 오른쪽 · 아래 · 왼쪽)와 다르다. 헷갈리기 쉽다.
