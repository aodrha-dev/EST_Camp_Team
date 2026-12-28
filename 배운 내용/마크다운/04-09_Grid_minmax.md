# 04-09. Grid 7> minmax 함수 (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/7> minmax 함수/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/7> minmax 함수/index.html` — 화면 뼈대

## CSS (주석까지 그대로)
```css
.grid {
    display: grid;
    column-gap: 3px;
}

/* ============================================================================ */

.container1 {

    /* 
        < minmax 함수 >

    - min 이상이면서 max 이하의 크기 범위를 설정.
    
    형식    :    minmax( min, max )
    */
    grid-template-columns: minmax(500px, 700px) minmax(200px, 300px);
}

/* ============================================================================ */

.container2 {
    grid-template-columns: repeat(5, minmax(200px, 1fr));
}
```

## 풀이
- `minmax(최소, 최대)` : 최소 이상 최대 이하에서 늘고 준다.
- `minmax(500px, 700px) minmax(200px, 300px)` : 열 두 개가 각자 범위를 갖는다. 화면이 700px(500 + 200)보다 좁아지면 더 줄지 않고 넘친다.
- `repeat(5, minmax(200px, 1fr))` : 다섯 칸이 똑같이 나눠 갖되 200px 밑으로는 안 줄어든다. 좁은 화면에서는 가로로 넘친다(줄이 바뀌지 않음) → 줄바꿈까지 되게 하려면 04-10 의 `auto-fit` / `auto-fill`.
- `column-gap: 3px` 를 `.grid` 공통 규칙에 두었다.
- 이 파일에서는 글자에 `font-size: larger; font-weight: bold;` 를 쓴다. `larger` 는 부모보다 한 단계 크게.
