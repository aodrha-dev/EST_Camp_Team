# 02-09 가상 요소 `::before` `::after` 와 사용자 정의 속성 `data-` · `attr()`

## 1. 원본
- `2026-12-03 | 4일차/2. CSS 파일/4) 선택자(Selector)/(11) 가상 요소 선택자(Pasduo-element Seloctors)/index.html` (이름 오타. 바른 철자는 pseudo-element selectors)
- `2026-12-04 | 5일차/1. CSS 파일/4) 선택자(Selector)/(12) 사용자 정의 속성(data-)과 attr 함수/index.html`

## 2. 가상 요소
고른 요소의 **특정 부분**에 스타일이나 내용을 준다.
| 가상 요소 | 자리 |
|---|---|
| `::before` | 요소 내용 **앞** |
| `::after` | 요소 내용 **뒤** |

- 가상 클래스(`:` 하나)와 구분하려고 `::` 두 개를 쓴다. 현재까지는 `:` 하나도 허용된다.
- `content` 속성에 넣을 글자를 쌍따옴표로 적는다.

```css
li {
    list-style: none;
}

li:first-child::before {
    content: "♡ ";
    color: red;
}

li:nth-child(2)::after {
    content: " ♡";
    color: red;
}

li:last-child::before,
li:last-child::after {
    content: " ★ ";
    color: blue;
}
```
```html
<ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ul>
```
화면: `♡ HTML` · `CSS ♡` · `★ JavaScript ★`. HTML 은 그대로 두고 CSS 로만 꾸밈 글자를 넣었다.

(보충 · 수업 자료에 없음) `content` 가 없으면 `::before` · `::after` 는 아예 나타나지 않는다.

## 3. 사용자 정의 속성 `data-`
- `data-` 뒤에 마음대로 이름을 붙여 값을 넣어 두는 HTML 속성. 그 값을 화면 내용으로 쓸 수 있다.
```html
<ul>
    <li data-before-heart="♡ ">HTML</li>
    <li data-after-heart=" ♡">CSS</li>
    <li data-beforeAfter-star=" ★ ">JavaScript</li>
</ul>
```

## 4. `attr()` 함수
- 괄호에 적은 속성의 값을 **문자열로** 돌려준다. 그 속성이 없으면 **빈 문자열**.
```css
li:first-child:hover::before {
    content: attr(data-before-heart);
    color: red;
}

li:nth-child(2):hover::after {
    content: attr(data-after-heart);
    color: red;
}

li:last-child:hover::before,
li:last-child:hover::after {
    content: attr(data-beforeAfter-star);
    color: blue;
}
```
- `:hover` 와 `::before` 를 이어 써서 **마우스를 올렸을 때만** 글자가 붙는다. 순서는 `요소:위치:상태::가상요소`.

(보충 · 수업 자료에 없음) HTML 은 속성 이름을 소문자로 바꿔 저장한다(`data-beforeAfter-star` → `data-beforeafter-star`). 예제는 작동하지만 이름은 처음부터 소문자와 `-` 로 짓는 것이 안전하다.
