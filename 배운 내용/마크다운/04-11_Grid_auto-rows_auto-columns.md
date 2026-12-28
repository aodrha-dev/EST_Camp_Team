# 04-11. Grid 9> grid-auto-rows, grid-auto-columns (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/9> grid-auto-rows, grid-auto-columns/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/9> grid-auto-rows, grid-auto-columns/index.html` — 화면 뼈대

이 파일에는 설명 주석이 없다. 코드만 있다.

## CSS
```css
.container1 {
    grid-template-columns: repeat(auto-fill, 100px);
    grid-auto-rows: 50px;
}

.container2 {
    
    grid-auto-columns: 200px;
    grid-auto-rows: 50px;

    /* grid-template-columns: 200px;
    grid-auto-rows: 50px; */
}

.container3 {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    grid-auto-rows: 50px
}
```

## 풀이
- `grid-template-*` 으로 정한 칸을 넘어 **저절로 생기는 행 · 열의 크기**를 정한다.
- `grid-auto-rows: 50px` : 줄이 몇 개가 되든 모두 50px. 칸 수를 모르는 `auto-fill` 과 짝으로 쓴다.
- `grid-auto-columns: 200px` : 템플릿 없이 쓰면 열이 하나만 생기고 그 폭이 200px. 잰 결과 200 × 50 상자 10개가 세로로 한 줄. 주석으로 남긴 `grid-template-columns: 200px` 도 같은 결과임을 견주게 한 코드다.
- 가장 쓸모 있는 꼴은 3번이다.
```css
.container3 {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    grid-auto-rows: 50px
}
```
- 마지막 선언의 `;` 이 빠져 있다. 마지막 줄이라 동작하지만 늘 붙이는 것이 안전하다.
