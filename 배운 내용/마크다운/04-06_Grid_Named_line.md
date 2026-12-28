# 04-06. Grid 4> Named line — 선에 이름 붙이기 (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/4> Named line/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/4> Named line/index.html` — 화면 뼈대

로고 · 메뉴 · 본문 · 옆칸 · 푸터가 있는 **화면 한 장 레이아웃**이다. 프로젝트 뼈대로 바로 본뜰 수 있다.

## HTML
```html
    <div id="grid_container">
        <div class="logo">Logo</div>
        <div class="menu">Menu</div>
        <div class="contents">Contents</div>
        <div class="aside">Aside</div>
        <div class="footer">Footer</div>
    </div>
```

## CSS (주석까지 그대로)
```css
#grid_container div {
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
}

/* ================================================================================= */

#grid_container {
    height: 100vh;
    display: grid;

    grid-template-rows: 2fr 8fr 3fr;

    /* 
        < grid 행 또는 열에 대한 라인 번호 네이밍(Naming) >

    - grid-template 관련 속성에 대한 행 또는 열을 구성 시 각각의 개별 구성 행 또는
      열 사이에 행번호 또는 열번호를 대신하는 명칭을 대괄호[] 안에 명시함으로써
      좀 더 직관적인 구조를 구성 가능.

    형식    :       [ 사용자정의_명칭 ]

    - 사용자정의_명칭 : 하이픈(-) 앞에는 임의 명칭을 사용하면 되지만 하이픈(-) 뒤에는
                        반드시 start 또는 end 키워드만 지정 가능.
                        사용자정의_명칭은 다중 구성 가능.
    */
    grid-template-columns: [col-start] 1fr [menu-start logo-end] 1fr [aside-start contents-end] 1fr [col-end]
}

.menu {
    /* 
        행 또는 열번호 대신 아래와 같이 네이밍된 행 또는 열번호 명칭을 지정 가능.
    */
    grid-column: menu-start / col-end;
}

.contents {
    grid-column: col-start / contents-end;
}

.footer {
    /* 
        네이밍된 행 또는 열번호의 start 와 end 의 사용자정의 명칭이 동일한 경우에는
        아래와 같이 / 로 start 와 end 를 구분할 필요없이 생략하여 사용자정의 명칭만
        지정 가능.
    */
    grid-column: col;
}
```

## 풀이
- `[이름]` 을 크기 값 **사이**에 적으면 그 선의 이름이 된다. 한 선에 이름을 여러 개 붙일 수 있다: `[menu-start logo-end]`.
- 선 이름을 번호 자리에 쓴다: `grid-column: menu-start / col-end`.
- `col-start` · `col-end` 처럼 앞 이름이 같으면 `grid-column: col` 로 줄인다.
- `height: 100vh` + `grid-template-rows: 2fr 8fr 3fr` 로 화면 높이를 2 : 8 : 3 으로 나눈다.

1280 × 900 화면에서 잰 결과:
```
┌ Logo (1열) ┬ Menu (2~3열)          ┐ 2fr
├ Contents (1~2열)      ┬ Aside (3열) ┤ 8fr
└ Footer (1~3열)                      ┘ 3fr
```
`logo` 와 `aside` 는 자리를 적지 않았다. 남은 칸에 자동으로 들어간다.

## 틀린 곳
- 주석의 "하이픈(-) 뒤에는 반드시 start 또는 end 키워드만 지정 가능" 은 사실과 다르다. 선 이름은 자유롭게 지을 수 있다. 다만 `grid-column: col` 처럼 **줄여 쓰려면** `-start` / `-end` 짝이어야 한다 (보충 · 수업 자료에 없음). 수업대로 `이름-start` / `이름-end` 로 짓는 것이 안전하다.
