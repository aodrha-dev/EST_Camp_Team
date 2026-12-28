# 02-16 `display` — `inline` · `block` · `inline-block`

## 1. 원본
- `2026-12-07 | 6일차/1. CSS 파일/7) display 속성/(1) inline, block, inline-block/index.html`

`display` 를 바꾸는 코드는 모두 **주석 속 실습**이다. (`display: inline-block` 과 `display: none` 은 다음 예제들에서 실제 코드로 나온다.) 폴더 번호는 (1) · (2) · (4) 로, **(3) 은 자료에 없다**.

## 2. 세 가지 값
| 값 | 옆으로 나란히 | 크기 지정(width · height) | 차지하는 너비 | 대표 |
|---|---|---|---|---|
| `inline` | O | X | 내용만큼 | `em`, `a`, `span` |
| `block` | X | O | 가로 전체(크기를 줄여도 남는 자리는 마진으로 채워짐) | `p`, `div`, `h1`~ |
| `inline-block` | O | O | 내용만큼(또는 지정한 크기) | `img` |

- `inline-block` 안에는 블럭 · 인라인 블럭 · 인라인 요소를 모두 넣을 수 있다.

## 3. 코드
```css
em,
p,
a,
div {
    background-color: greenyellow;
    color: red;
    font-weight: bold;
    font-size: 1.5em;
}

/* em {
    display: block;
} */

/*
    line-height 로 인라인 요소의 높이를 결정하였으므로 height 는 생략 가능하지만,
    이는 기본적으로 인라인 요소인 em 을 블록 요소로 변경했기 때문에 가능.
    단, line-height 는 요소 자체의 높이를 결정하는 것이 아니므로, 블록 요소에
    height 를 지정하지 않고 line-height 만 지정하면, 요소 자체의 높이는 내부 콘텐츠에
    의존적이게 되어 텍스트가 줄 수에 따라 요소의 높이가 유동적이게 문제점 발생.
    따라서 요소의 크기가 고정되어 있는 경우에는 내부 컨텐트의 크기에 영향을 받지 않도록
    height 를 지정하는 것이 바람직.
*/

/* em {
    display: inline-block;
    width: 5em;
    height: 5em;
    text-align: center;
    line-height: 5em;
} */

/* p {
    width: 5em;
    height: 5em;
} */

/* p {
    display: inline;
} */

/* a {
    display: inline-block;
    width: 5em;
    height: 5em;
    text-align: center;
    line-height: 5em;
} */

/* div {
    display: inline-block;
    width: 5em;
    height: 5em;
} */
```
```html
<h2>inline &rArr; block</h2>
<em>Test1</em>
<hr>

<h2>block &rArr; inline</h2>
<p>Test2</p>
<hr>

<h2>inline &rArr; inline-block</h2>
<a href="#">Test3</a>
<hr>

<h2>inline-block &gt; block</h2>
<div>
    <h3>Test4</h3>
</div>
```

네 실습(하나씩 주석을 풀어 확인):
| 요소 | 바꾸기 | 보이는 변화 |
|---|---|---|
| `em` | inline → block | 배경이 가로 전체로 |
| `p` | width · height 지정 → `display: inline` | 인라인이 되면 크기 지정이 먹지 않음 |
| `a` | inline → inline-block + 크기 | 정사각형 단추 모양 |
| `div` | block → inline-block + 크기 | 내용만큼만 차지하는 상자 |

`font-size: 1.5em` = 24px 이므로 `5em` = 120px.

## 4. 본뜰 것 — 가운데 글자가 있는 정사각형 단추
```css
a {
    display: inline-block;
    width: 5em;
    height: 5em;
    text-align: center;
    line-height: 5em;
}
```
- `text-align: center` = 가로 가운데, `line-height` 를 `height` 와 같게 = 세로 가운데(**한 줄일 때**).
- 강사 주의: `line-height` 만 주고 `height` 를 빼면 줄 수에 따라 높이가 바뀐다. 크기가 정해진 상자는 `height` 를 **꼭 적는다**.

HTML 특수문자: `&rArr;`(⇒), `&gt;`(>).
