# 02-18 `overflow` 와 말줄임 `text-overflow: ellipsis`

## 1. 원본
- `2026-12-07 | 6일차/1. CSS 파일/7) display 속성/(4) overflow(white-space:nowrap),  text-overflow : ellipsis/index.html`
  - 폴더 이름의 쉼표 뒤 두 번째 빈칸은 보통 띄어쓰기가 아니라 특수 공백(NBSP)이다. 경로를 손으로 치면 안 열리니 복사해서 쓴다.

## 2. `overflow` — 자식이 부모 상자를 넘칠 때
| 값 | 뜻 |
|---|---|
| `visible` | 넘쳐도 그대로 보임(**디폴트**) |
| `hidden` | 넘친 부분을 숨김 |
| `scroll` | 넘치든 말든 가로 · 세로 스크롤바를 **늘** 만듦 |
| `auto` | 넘친 방향에만 스크롤바 |

| 속성 | 뜻 |
|---|---|
| `overflow-x` | 가로만 (`hidden` 으로 쓰임) |
| `overflow-y` | 세로만 (`hidden` 으로 쓰임) |

```css
p {
    background-color: antiquewhite;
    border: 1px solid;
    height: 80px;
    margin-bottom: 200px;

    overflow: visible;
}

/*
    < hidden >

- 부모요소에 대하여 자식요소가 흘러 넘쳐 표시되는 부분을 숨김.
*/
p:nth-of-type(2) {
    overflow: hidden;
}

p:nth-of-type(2):hover {
    overflow: visible;
}

p:nth-of-type(n+3) {
    width: 300px;
}

/*
    < white-space : nowrap >

- 텍스트는 기본적으로 지정된 컨텐트 너비 영역에 둘러싸이는 특성(normal)으로 인해
오른쪽 끝 영역에 닿으면 자동으로 개행되는 특성을 가지는데, 이러한 너비를 둘러
싸는 디폴트 속성을 해제하는 값이 nowrap.

*/
p:nth-of-type(3) {
    white-space: nowrap;
}

/*
    < overflow-x : hidden >

- 부모요소에 대하여 자식요소가 수평으로 흘러 넘쳐 표시되는 부분을 숨김.
*/
p:nth-of-type(3):hover {
    overflow-x: hidden;
}

/*
    < overflow-y : hidden >

- 부모요소에 대하여 자식요소가 수직으로 흘러 넘쳐 표시되는 부분을 숨김.
*/
p:nth-of-type(4):hover {
    overflow-y: hidden;
}

/*
    < scroll >

- 흘러 넘치는 여부에 상관없이 수평과 수직 모두에 대하여 스크롤 바 생성.
*/
p:nth-of-type(5) {
    overflow: scroll;
}

/*
    < auto >

- 자식 요소가 부모의 수평 또는 수직 영역을 벗어나 흘러 넘치는 경우,
  흘러 넘치는 방향에 대해서만 스크롤 바 생성.
*/
p:nth-of-type(5):hover {
    overflow: auto;
}
```

- (보충 · 수업 자료에 없음) 한쪽만 `hidden` 으로 두면 다른 쪽은 `visible` 이 아니라 `auto` 처럼 동작한다(브라우저로 확인함). 그래서 4번 문단에 올리면 가로 쪽 스크롤바가 생길 수 있다.

## 3. 말줄임표 — 그대로 가져다 쓸 한 벌
```css
p:nth-of-type(6) {
    height: initial;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}
```
네 가지가 **모두** 있어야 `…` 이 나온다.
1. **너비가 정해져 있을 것** — 블럭 요소이거나, 인라인 블럭이면 너비를 지정. (예제는 앞의 `p:nth-of-type(n+3) { width: 300px; }`)
2. `white-space: nowrap;` — 줄바꿈 막기
3. `overflow: hidden;` — 넘친 것 숨기기
4. `text-overflow: ellipsis;` — 잘린 끝을 `…` 으로. 디폴트는 `clip`(그냥 자름)

`height: initial` 은 위에서 모든 `p` 에 준 `height: 80px` 을 되돌려 한 줄 높이로 만든 것.

## 4. 이상한 점
- 태그를 `<P> … </P>` 로 대문자로 썼다(작동은 함). 프로젝트에서는 소문자로.
- 6번 제목이 "overflow(scroll, auto)" 인데 실제 내용은 `text-overflow` 다.
- `border: 1px solid;` 는 색을 생략한 꼴 → 글자색을 따른다.
