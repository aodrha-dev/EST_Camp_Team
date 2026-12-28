# 02-13 단위 — `px` `%` `em` `rem` 과 `calc()`

## 1. 원본
- `2026-12-04 | 5일차/1. CSS 파일/6) 단위(Unit)/(1) px, %, em, rem 단위(calc 함수)/index.html`

시맨틱 태그(header · nav · main · section · aside · article · footer)로 네이버 첫 화면을 흉내 낸 뼈대 위에서 단위를 하나씩 견준다.

## 2. 한눈에
| 단위 | 무엇을 기준으로 | 겹치면 |
|---|---|---|
| `px` | 고정 크기 | 그대로. font-size 에 쓰면 앞의 배율이 **초기화** |
| `%` | **부모의 같은 속성** | 비율이 계속 곱해짐 |
| `em` | **font-size**(부모에게서 온 크기, 자기 font-size 가 있으면 그것) | font-size 가 em 이면 곱해짐 |
| `rem` | **html(root) 의 font-size** 만 | 겹치지 않음. 늘 같은 기준 |

- font-size 를 아무 데도 안 줬으면 html 의 디폴트 **16px**.
- font-size 의 최소 크기는 브라우저마다 다를 수 있다. 강사 설명: 크롬은 10px.

## 3. HTML 뼈대
```html
<header>
    <h1>네이버 로고, 검색 창</h1>
    <nav>
        <h2>메일, 카페, 블러그, 지신in (바로 가기 메뉴)</h2>
    </nav>
</header>

<main>
    <section>
        <h3>헤드라인 뉴스</h3>
        <p>Lorem ipsum <strong>dolor</strong> sit amet consectetur adipisicing elit.</p>
    </section>

    <section>
        <h3>주제별 토론</h3>
        <p>Lorem ipsum <strong>dolor</strong> sit amet consectetur adipisicing elit.</p>
    </section>

    <aside>
        <h3>로그인, 광고, 쇼핑</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
    </aside>

    <article>
        <h3>카페, 블러그</h3>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        <p><em>ipsum</em> dolor sit amet consectetur adipisicing elit.</p>
    </article>
</main>

<footer>
    <h4>네이버 상호, 약관, 고객센터</h4>
</footer>
```

## 4. 코드와 계산
### `px` · `%` 너비
```css
h1 {
    background-color: yellow;
    width: 400px;
}

h2 {
    background-color: greenyellow;
    width: 50%;
}
```
### `%` 와 `em` 의 font-size — 결과가 같다
```css
section:nth-child(1) p {
    background-color: brown;
    font-size: 80%;
    /* 16px * 0.8 = 12.8px */
}

section:nth-child(1) p strong {
    color: white;
    font-size: 150%;
    /* 12.8px * 1.5 = 19.2px */
}

section:nth-child(2) p {
    background-color: aquamarine;
    font-size: .8em;
    /* 16px * 0.8 = 12.8px */
}

section:nth-child(2) p strong {
    color: red;
    font-size: 1.5em;
    /* 12.8px * 1.5 = 19.2px */
}
```
### `em` 과 `%` 의 차이 — 너비에 쓰면 드러난다
```css
  aside {
      background-color: bisque;
      width: 20em;
      /*
  16px * 20 = 320px
*/
  }

  aside h3 {
      background-color: blueviolet;
      width: 80%;
      /*
  320px * 0.8 = 256px
*/
  }

  aside p {
      background-color: cyan;
      width: 20em;
      /*
  16px * 20 = 320px   - 상속 계층 내 font-size 속성 크기가 변하지 않는 한 다른 속성에 대한
                        상속 계층간 em 단위 적용은 최상위 부모 계층에 지정된 font-size 속성
                        크기에 대한 배율만 적용.
*/
  }
```
- `aside h3` 의 `80%` 는 **부모 너비** 320px 의 80% = 256px.
- `aside p` 의 `20em` 은 부모 너비와 상관없이 **font-size** 16px × 20 = 320px. em 은 어느 속성에 써도 font-size 만 본다.
### `calc()` 와 px 초기화
```css
  article {
      background-color: darkseagreen;
      font-size: 120%;
      width: 30em;
      /*
  16px * 1.2 * 30 = 576px    - width
*/
  }

  article h3 {
      background-color: coral;

      /*
  < calc 함수 >

- 단일 값이 아닌, 단위간 산술 연산이 필요한 경우 활용.
*/
      font-size: calc(0.5em + 5px);
      /*
  16 * 1.2(120%) * 0.5 + 5px = 14.6px
*/
  }

  article p:nth-of-type(1) {
      background-color: hotpink;
      font-size: 14px;
      /*
  font-size 속성이 px 단위로 초기화되었으므로 상위 계층에서 지정된
  비율이나 배율은 모두 무시.
*/

      width: 20em;
      /* 14px * 20 = 280px */
  }

  article p:nth-of-type(2) {
      background-color: aquamarine;
      font-size: 1.4em;
      width: 50%;
      /*
  16px * 1.2 * 1.4 = 26.88px    - font-size
  576px * 0.5 = 288px           - width
*/
  }
```
| 요소 | 계산 | 결과 |
|---|---|---|
| `article` 너비 | 16 × 1.2 × 30 | 576px |
| `article h3` 글자 | 16 × 1.2 × 0.5 + 5 | 14.6px |
| `article p` 1번째 너비 | 14 × 20 | 280px (font-size 를 px 로 새로 정했으므로 위 비율 무시) |
| `article p` 2번째 글자 | 16 × 1.2 × 1.4 | 26.88px |
| `article p` 2번째 너비 | 576 × 0.5 | 288px |

`calc()` : 단위가 다른 값끼리 계산할 때 쓴다. `+` 앞뒤는 **공백을 둔다**(예제 표기 그대로. (보충 · 수업 자료에 없음) `+` `-` 는 공백이 없으면 작동하지 않는다). 6일차 스프라이트 예제에 `calc(-305px * 2)` 도 주석으로 나온다.
### `rem`
```css
  footer {
      background-color: blue;
      font-size: 30px;
  }

  footer h4 {
      background-color: silver;
      font-size: 1.3rem;
      width: 20rem;
      /*
  16px * 1.3 = 20.8px       - font-size
  16px * 20 = 320px         - width
*/
  }
```
- `footer` 가 30px 여도 `h4` 의 `1.3rem` 은 16 × 1.3 = 20.8px.

### root 크기 바꾸기 (주석)
`html { font-size:20px; }` 또는 `:root { font-size:20px; }`. `:root` 는 문서의 root 요소를 고르는 **가상 클래스**이고 HTML 에서는 html 태그다. 다음 예제에서는 `:root` 가 실제 선택자로 쓰인다.
