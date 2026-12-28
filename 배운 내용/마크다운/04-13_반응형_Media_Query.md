# 04-13. 반응형 — Media Query (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/12) 반응형/Media Query/css/index1.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/12) 반응형/Media Query/index.html` — 화면 뼈대
- `css/index2.css` — 같은 화면을 새 문법(Media Queries Level 4)으로 쓴 것

`index.html` 은 `index1.css` 만 연결한다. `index2.css` 를 보려면 `link` 의 `href` 를 바꿔야 한다. 두 파일의 결과는 같다(크롬에서 511 · 512 · 831 · 832px 을 재 확인).

## HTML
```html
    <h1>Media Query</h1>
    <hr>

    <div class="imgContainer">
        <img src="image/bg1.jpg" alt="img">
        <img src="image/bg2.jpg" alt="img">
        <img src="image/bg3.jpg" alt="img">
        <img src="image/bg4.jpg" alt="img">
    </div>
```

## 끊는 너비 (수업 숫자 그대로)
| 조건 | px 로 | `h1` | `.imgContainer` | `img` | 모양 |
|---|---|---|---|---|---|
| 기본 (조건 없음) | 512px 미만 | `1em` (16px) | `12.25em` × `12.25em` (196px) | `50%` × `50%` | 2 × 2 작게 |
| `32em` 부터 | 512px 이상 832px 미만 | `2em` (32px) | `25em` × `25em` (400px) | 그대로 | 2 × 2 크게 |
| `52em` 부터 | 832px 이상 | `3em` (48px) | `50em` × `12.5em` (800 × 200px) | `25%` × `100%` | 한 줄에 4장 |

`1em = 16px` 로 계산한다 (32 × 16 = 512, 52 × 16 = 832). 11일차 사용자 지정 속성 페이지는 `560px` 에서 한 번 끊는다: `@media (width <=560px)` → 04-19. **이 묶음에서 배운 끊는 너비는 `32em`, `52em`, `560px` 셋뿐이다.**

## CSS — index1.css (주석까지 그대로)
```css
h1 {
    text-align: center;
}

.imgContainer {
    display: flex;
    flex-wrap: wrap;
    margin: auto;
}

h1,
.imgContainer,
.imgContainer img {

    /* 
        transition: property duration delay

    - duration 을 제외한 property 와 delay 는 모두 생략 가능하며
      이때에는 디폴트로 property 는 all, delay 는 0 이 적용.

    transition: opacity .5s ease-out, width .7s ease-out;
    */
    transition: all .2s .2s;
}

/* ====================================================================== */
/*  뷰포트의 너비가 512px 미만에서 구현할 CSS 정의  */

h1 {
    font-size: 1em;
}

.imgContainer {
    width: 12.25em;
    height: 12.25em;
}

.imgContainer img {
    width: 50%;
    height: 50%;
}

/* ====================================================================== */


/* 
    < Media Query >

- and 와 쉼표(,) 또는 not 연산자를 조합하여 조건규칙들간에 대한 조합이 가능.

※ 연산자 적용시 반드시 띄어쓰기에 주의.
    
형식 예시    :     (규칙 또는 조건) and ( 규칙 또는 조건 )  { 반영할 CSS }

*/

/*  
    뷰포트의 너비가 512px 이상이면서 832px 이하에서 구현할 CSS 정의.
    실질적으로는 마지막에 설정하는 "@media (min-width:52em)" 설정으로 인해,
    아래 설정은 832px 미만(831px 이하) 에서 동작되고 "and (max-width:52em)" 설정 불필요.
*/
@media (min-width:32em) and (max-width:52em) {
    h1 {
        font-size: 2em;
    }

    .imgContainer {
        width: 25em;
        height: 25em;
    }
}

/*  뷰포트의 너비가 832px 이상에서 구현할 CSS 정의  */
@media (min-width:52em) {
    h1 {
        font-size: 3em;
    }

    .imgContainer {
        flex-wrap: nowrap;
        width: 50em;
        height: 12.5em;
    }

    .imgContainer img {
        width: 25%;
        height: 100%
    }
}
```

## CSS — index2.css 의 다른 부분
```css
/* 
    Media Queries Level 4부터는 새로운 범위 표현 구문을 사용해 더 간결한 미디어 쿼리를 작성 가능
*/

/*  뷰포트의 너비가 512px 이상이면서 832px 미만에서 구현할 CSS 정의  */
@media (width >= 32em) {
    h1 {
        font-size: 2em;
    }

    .imgContainer {
        width: 25em;
        height: 25em;
    }
}

/*  뷰포트의 너비가 832px 이상에서 구현할 CSS 정의  */
@media (width >= 52em) {
    h1 {
        font-size: 3em;
    }

    .imgContainer {
        flex-wrap: nowrap;
        width: 50em;
        height: 12.5em;
    }

    .imgContainer img {
        width: 25%;
        height: 100%
    }
}
```

## 문법 풀이
| 쓴 것 | 뜻 |
|---|---|
| `@media (조건) { 규칙들 }` | 조건이 맞을 때만 안의 CSS 를 적용 |
| `(min-width:32em)` = `(width >= 32em)` | 너비가 32em **이상** |
| `(max-width:52em)` = `(width <= 52em)` | 너비가 52em **이하** |
| `and` | 둘 다 맞을 때. **앞뒤에 반드시 띄어쓰기** |
| `,` · `not` | 또는 · 아닌. 주석에만 나오고 코드에는 없음 |

## 작성 방식 — 작은 화면 먼저
1. 공통 규칙 → 2. 작은 화면 기본 규칙 → 3. `min-width` 가 작은 것부터 큰 것 순으로 `@media`.
- 뒤에 쓴 것이 앞을 덮으므로 순서가 중요하다. 832px 에서는 두 조건이 다 맞지만 뒤에 있는 `52em` 규칙이 이긴다. 그래서 강사는 `and (max-width:52em)` 이 "불필요"하다고 적었고, index2.css 에서는 뺐다.
- `@media` 안에는 **바뀌는 속성만** 적는다.
- `@media` 안의 규칙은 한 단계 더 들여쓴다.
- `viewport` 메타 태그가 있어야 휴대폰에서 제대로 동작한다. 모든 HTML 에 들어 있다:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
- `transition: all .2s .2s` 를 걸어 화면 폭을 바꿀 때 부드럽게 변한다(0.2초 기다렸다가 0.2초 동안).

## 프로젝트에서 본뜨기
- 이미지 네 장이 2 × 2 → 4 × 1 로 바뀌는 갤러리.
- 핵심은 `flex-wrap: wrap` ↔ `nowrap` 과 `img` 폭 `50%` ↔ `25%`.
- `margin: auto` 로 컨테이너를 가운데 둔다.
