# 02-19 `white-space`

## 1. 원본
- `2026-12-07 | 6일차/1. CSS 파일/8) Text 관련 속성(여기부터 css 파일 지정)/(1) white-space/index.html` · `css/index.css`

이 예제부터 스타일을 `css/index.css` 로 뺀다. HTML 쪽은 `<link rel="stylesheet" href="./CSS/index.css">`.

## 2. 값
공백 문자(white-space) = 띄어쓰기 · 탭 · 줄바꿈.
| 값 | 이어진 공백 · 탭 | 소스의 줄바꿈 | 너비 끝에서 자동 줄바꿈 |
|---|---|---|---|
| `normal` (디폴트) | 하나로 줄임 | 공백으로 봄 | O |
| `nowrap` | 하나로 줄임 | 공백으로 봄 | **X** |
| `pre` | **그대로** | **그대로** | X (`pre` 태그와 같음) |
| `pre-wrap` | **그대로** | **그대로** | O |
| `pre-line` | 하나로 줄임 | **그대로** | O |

```css
p {
    background-color: antiquewhite;
    width: 500px;
    margin-bottom: 50px;
}

/*
    < normal >

- white-space 속성 미설정 시의 디폴트 값으로 white-space 문자(공백, 탭, 개행)를 모두 공백으로 처리하고
  연속된 white-space 문자도 하나의 공백으로만 인정.
  또한 텍스트가 수평 너비 영역 끝에 닿으면 자동으로 개행되는 특성.
*/
p:nth-of-type(1) {
    white-space: normal;
}

/*
    < nowrap >

- normal 특성에서 텍스트가 수평 너비 영역 끝에 닿을때 자동 개행되는 특성을 해제.
*/
h2:nth-of-type(1):hover+p {
    white-space: nowrap;
}

/*
    < pre >

- pre 태그와 동일한 기능.
*/
p:nth-of-type(2) {
    white-space: pre;
}

/*
    < pre-wrap >

- pre 속성과 동일하게 적용되데 수평 너비 영역을 벗어났을 때 nowrap 되는 특성을 warp 으로 변경.
*/
p:nth-of-type(3) {
    white-space: pre-wrap;
}

/*
    < pre-line >

- pre 속성과 동일하게 적용되데 탭과 연속 공백을 제외한 개행만을 인정을 하고 wrap 특성 적용.
*/
p:nth-of-type(4) {
    white-space: pre-line;
}
```

- 주석의 `warp` 은 `wrap` 오타.
- 쓸모: 메뉴가 두 줄로 꺾이는 것을 막을 때와 말줄임표(`02-18`)에 `nowrap`.
