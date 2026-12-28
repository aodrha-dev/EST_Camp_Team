# 02-25 `font-family` · `@font-face` · 구글 웹폰트 · `font`

## 1. 원본
- `2026-12-07 | 6일차/1. CSS 파일/8) Text 관련 속성(여기부터 css 파일 지정)/(8) font-family, font/index.html` · `css/index.css`
- 같은 폴더 `Shizuru/Shizuru-Regular.ttf` (글꼴 파일, 열지 않음)
- 주석이 가리키는 웹폰트 엑셀 파일은 자료에 없다.

## 2. `font-family`
| 값 | 뜻 |
|---|---|
| `serif` | 꺾인 선이 있는 글꼴(명조체) |
| `sans-serif` | 꺾인 선이 없는 글꼴(고딕체) |
| `cursive` | 필기체 |
| `monospace` | 모든 글자 너비가 같은 글꼴 |
| `dotum`, `"돋움"` | 컴퓨터에 깔린 글꼴 이름 |
| `'Dancing Script', cursive` | 앞에서부터 차례로 찾아 쓰는 목록 |

- 한글 이름이나 **공백이 있는 이름은 따옴표**로 감싼다.
- 여러 개 적으면 **앞의 것이 우선**. 앞 글꼴에 없는 글자(한글 등)는 뒤 글꼴로 그린다. 마지막에는 `cursive` 같은 큰 갈래 이름을 둔다.
```css
.serif {
    font-family: serif;
}

.sans_serif {
    font-family: sans-serif;
}

.cursive {
    font-family: cursive;
}

.monospace {
    font-family: monospace;
}

.dotum_eng {
    font-family: dotum;
}

/*
    한글형식의 폰트명이나 공백이 포함된 폰트는 쌍따옴표("") 구분자 지정.
*/
.dotum_kor {
    font-family: "돋움";
}
```

## 3. 외부 글꼴 ① `@font-face` (파일을 내려받아 쓰기)
At-rule(`@`) = CSS 에 행동 방식을 지시하는 문.
```css
@font-face {

    /* font-face 지시자 내 font-family 에 지정하는 폰트명은 사용자 임의로 지정 가능. */
    font-family: shizuru;
    src: url(../font/Shizuru/Shizuru-Regular.ttf);
}

.shizuru {
    font-family: shizuru;
}
```
| 부분 | 뜻 |
|---|---|
| `font-family` | 내가 붙이는 글꼴 이름(마음대로) |
| `src: url(...)` | 글꼴 파일 경로 |

- 글꼴은 https://fonts.google.com 에서 내려받는다. 용량이 크면 로딩이 느려진다.
- **틀린 곳**: 경로가 `../font/Shizuru/…` 인데 자료에는 `font` 폴더가 없고 `Shizuru/` 가 바로 있다. 그대로는 글꼴이 안 뜬다. 자료 폴더 짜임이라면 `url(../Shizuru/Shizuru-Regular.ttf)` 가 맞다.

## 4. 외부 글꼴 ② 구글 웹폰트 (링크로 쓰기)
```html
<!--
    < 구글 웹폰트(Google Fonts) 링크 지정 >

    - 외부 웹폰트를 사용하기 위해 Google Fonts에서 제공하는 CSS 링크를 지정.
    - 웹폰트 다운로드 및 적용 지연을 줄이기 위해 외부 CSS 파일을 연결하는
      link 태그보다 먼저 선언하는 것을 권장.
    - 반드시 먼저 선언해야 하는 것은 아니지만, 브라우저가 웹폰트 리소스를
      일찍 발견하여 다운로드할 수 있도록 하는 데 도움.
-->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Dancing+Script:wght@400;500;600;700&family=Dokdo&display=swap"
    rel="stylesheet">
<link rel="stylesheet" href="./CSS/index.css">
```
| 부분 | 뜻 |
|---|---|
| `rel="preconnect"` | 글꼴 서버에 미리 연결해 두기. 글꼴 `link` 보다 **앞에** 두는 것을 권장 |
| `crossorigin` | 다른 사이트에서 글꼴을 받을 때 붙이는 속성(값 없음). 주석 설명은 없고 구글이 준 코드에 들어 있다 |
| `family=Dancing+Script:wght@400;500;600;700` | 글꼴 이름(공백은 `+`)과 두께들 |
| `&family=Dokdo` | 글꼴 하나 더 |
| `&display=swap` | (보충 · 수업 자료에 없음) 글꼴을 받는 동안 기본 글꼴로 먼저 보여 줌 |

순서: preconnect 두 줄 → 글꼴 link → **내 `index.css` 가 맨 마지막**.
```css
.goole_web_font {
    /* 영문 폰트 지정. ( 영문 폰트만 지원 ) */
    font-family: 'Dancing Script', cursive;

    /* 한글 폰트 지정. ( 한/영 폰트 모두 지원) */
    /* font-family: 'Dokdo', cursive; */


    /*
        < 구글 웹폰트를 이용하여 영어와 한글 폰트 동시 지정 >

    - 개별 폰트별로 한글과 영문을 동시에 지원하는 폰트가 있는가한 반면 그렇지
      못한 폰트도 있어, 동시에 한/영 폰트를 지정하는 경우 폰트 나열 순서대로
      우선순위가 매겨지는 특성이 있으므로 한/영 폰트 동시 지정이 되지않는 경우,
      font-family 나열 순서를 바꾸거나 또는 각각을 태그로 분리하여 개별 폰트 지정.
    */

    /* font-family: 'Dancing Script', 'Dokdo', cursive; */
}
```
- `Dancing Script` 는 영문만, `Dokdo` 는 한글 · 영문 모두 지원.
- 클래스 이름 `goole_web_font` 는 `google` 오타지만 HTML 과 CSS 가 같아서 작동한다.

## 5. `font` — 한꺼번에 쓰기
```
font : font-style font-variant font-weight font-size/line-height font-family
```
```css
.font_1 {
    font: 50px 'Dokdo';
}

.font_2 {
    font: italic normal bold 32px/100px 'Dancing Script';
}
```
- `font-size` 와 `font-family` 는 **필수**. 나머지는 생략 가능.
- `font-style` · `font-variant` · `font-weight` 는 `font-size` **앞에**(셋의 순서는 자유).
- `line-height` 는 `font-size` 뒤에 `/` 로. `font-family` 는 **맨 끝**.
- 색은 `font` 에 넣을 수 없다. `color` 로 따로.
