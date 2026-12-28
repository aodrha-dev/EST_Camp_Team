# 02-23 `text-align` 과 `word-break`

## 1. 원본
- `2026-12-07 | 6일차/1. CSS 파일/8) Text 관련 속성(여기부터 css 파일 지정)/(6) text-align(word-break:break-all)/index.html` · `css/index.css`

## 2. `text-align` — 가로 정렬
**부모가 되는 블럭 요소나 테이블 요소에** 주면 그 안의 인라인 · 인라인 블럭 요소(글자, 이미지)가 정렬된다.
| 값 | 뜻 |
|---|---|
| `left` | 왼쪽 |
| `right` | 오른쪽 |
| `center` | 가운데 |
| `justify` | 양쪽 맞춤. 단어를 깨지 않고 줄을 바꾼 뒤 단어 간격을 벌려 양끝을 맞춤 → 긴 단어가 넘어가면 **간격이 너무 벌어질 수 있음** |

## 3. `word-break: break-all`
단어를 줄 끝에서 **깨서** 줄을 바꾼다. justify 의 벌어진 공백 문제를 없앤다.

## 4. 코드
```css
p {
    border: 1px solid blue;
    width: 500px;
}

p:nth-of-type(1) {
    text-align: left;
}

p:nth-of-type(2) {
    text-align: right;
}

p:nth-of-type(3) {
    text-align: center;
}

p:nth-of-type(4) {
    text-align: justify;
}

p:nth-of-type(4):hover {
    word-break: break-all;
}

div {
    background-color: bisque;
    text-align: center;
}

div:hover p {
    display: inline-block;
    width: 200px;
}
```
```html
<div>
    <p>vero aspernatur minima possimus</p>
    <img src="image/jeep_logo.png" alt="jeep">
</div>
```

- 마지막 `div` : `p` 는 블럭이라 `text-align: center` 를 줘도 상자 자체는 가운데로 가지 않는다. 마우스를 올려 `inline-block` 이 되면 이미지와 **나란히 가운데** 놓인다. → 상자를 가운데로 보내는 방법: 부모에 `text-align: center`, 자식은 `inline-block`.
