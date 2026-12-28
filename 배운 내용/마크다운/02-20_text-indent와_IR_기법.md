# 02-20 `text-indent` 와 IR(Image Replacement) 기법

## 1. 원본
- `2026-12-07 | 6일차/1. CSS 파일/8) Text 관련 속성(여기부터 css 파일 지정)/(2) text-indent 와 IR(Image Replacement) 기법/index.html` · `css/index.css`

## 2. `text-indent` — 첫 줄 들여쓰기 · 내어쓰기
```css
.text-indent1 {
    text-indent: 50px;
}

/*
    들여쓰기한 공간도 텍스트와 동일하게 취급되어 들여쓰기한 이후의 텍스트가
    수평 컨텐트 영역을 넘치면 개행됨에 주의.
*/
.text-indent2 {
    text-indent: 5000px;
}

/*
    text-indent 를 음수로 지정함으로써 문서에 컨텐트는 보존되지만 화면에는
    표시되지 않도록 설정 가능.
*/
.text-indent3 {
    text-indent: -9999em;
}
```
- 들여쓸 글자가 아니라 **부모에게** 준다. 부모는 **블럭 또는 인라인 블럭**이어야 한다(인라인이면 안 됨).
- 들여쓴 자리도 글자로 친다. 너비를 넘으면 줄이 바뀐다.
- 음수(`-9999em`)를 주면 글자가 화면 밖으로 나가 **문서에는 있지만 보이지 않는다**.

## 3. IR 기법
검색과 스크린 리더를 위한 **글자는 남겨 두고, 화면에는 이미지**를 보여 주는 방법.
```html
<h2 class="jeep_logo">
    <span>jeep</span>
    <a href="#">
        <img src="./image/jeep_logo.png" alt="jeep_logo">
    </a>
</h2>
<hr>

<h2 class="starbucks_logo">
    <a href="#">
        starbucks
    </a>
</h2>
<hr>

<h2 class="starbucks_logo_small">
    <span>starbucks</span>
    <a href="#">
        <img src="./image/starbucks_logo.jpg" alt="starbucks_logo">
    </a>
</h2>
```

| 방법 | 어떻게 | 장단점 (강사 설명) |
|---|---|---|
| ① 지프 | 글자 `span` 을 `display: none`, 이미지는 `img` | 검색도 안 되고 스크린 리더도 못 읽음 — **단점** |
| ② 스타벅스 | `a` 에 배경 이미지 + `text-indent: -9999em` | 스크린 리더가 읽음. 이런 요소가 많으면 로딩이 느려질 수 있음 |
| ③ 스타벅스 작은 것 | 글자 `span` 만 밖으로 밀고 `img` 를 따로 둠 | `img` 라서 `width: 50%` 로 크기 조절 가능 |

②③ 의 핵심 줄은 **주석**이다. 주석을 모두 푼 완성형:
```css
/* ② 배경 이미지로 글자 바꾸기 */
.starbucks_logo a {
    font-size: 3em;
    background-image: url(../image/starbucks_logo.jpg);
    display: inline-block;
    width: 643px;
    height: 500px;
    text-indent: -9999em;
}

/* ③ 글자만 숨기고 img 쓰기 */
.starbucks_logo_small span {
    display: inline-block;
    text-indent: -9999em;
}
.starbucks_logo_small img {
    width: 50%;
}
```
강사 주의점
- `text-indent` 를 바깥 `h2` 에 주면 `a` 까지 사라져 **링크를 누를 수 없다**. `a` 에 준다.
- `a` 는 인라인이라 크기를 못 준다 → `inline-block` 으로 바꾸고 이미지 크기만큼 `width` · `height` 를 **꼭 지정**. 안 하면 배경이 안 보이거나 잘린다.
- `3em` 은 16px 이 아니라 `h2` 의 24px 기준 = 72px.
- CSS 파일이 `css/` 안에 있으므로 이미지 경로는 한 칸 올라가 `../image/…`. HTML 에서는 `./image/…`.
