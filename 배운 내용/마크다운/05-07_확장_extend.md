# 05-07 확장 (@extend)

원본: `01_Sass/examples/09_extend.scss` · `.css` · `.html`

## 1. 문법 한눈에

| 문법 | 뜻 |
|---|---|
| `%이름 { }` | 자리표시자(placeholder). 확장한 선택자가 없으면 CSS 에 안 나온다 |
| `@extend %이름;` | 지금 선택자를 그 규칙의 선택자 목록에 넣는다 |
| `@extend .클래스;` | 보통 선택자도 확장할 수 있다 |

믹스인은 선언을 **복사**하고, `@extend` 는 선택자를 **한 규칙으로 묶는다**. 그래서 결과 CSS 의 반복이 줄어든다.

## 2. 예제 전체

```scss
%surface {
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    background: #fff;
}

.card {
    @extend %surface;
    padding: 16px;
}

.panel {
    @extend %surface;
    padding: 24px;
}

.tag {
    display: inline-block;
    border-radius: 999px;
}

.pill {
    @extend .tag;
    padding: 4px 10px;
}

@media (min-width: 768px) {
    %surface {
        border: 1px solid #ec6517;
        border-radius: 50px;
        background: #95dbc6;
    }

    .card {
        @extend %surface;
        padding: 32px;
    }

    .panel {
        @extend %surface;
        padding: 48px;
    }
}
```

컴파일된 CSS:

```css
.panel, .card {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  background: #fff;
}

.card {
  padding: 16px;
}

.panel {
  padding: 24px;
}

.tag, .pill {
  display: inline-block;
  border-radius: 999px;
}

.pill {
  padding: 4px 10px;
}

@media (min-width: 768px) {
  .card, .panel {
    border: 1px solid #ec6517;
    border-radius: 50px;
    background: #95dbc6;
  }
  .card {
    padding: 32px;
  }
  .panel {
    padding: 48px;
  }
}
```

풀이:

- `%surface` 라는 이름은 사라지고 그 자리에 `.panel, .card` 가 들어갔다.
- `.pill` 은 `.tag` 를 확장해 `.tag, .pill` 로 묶였다. HTML 에서 `class="pill"` 만 써도 `.tag` 모양을 받는다.
- 묶인 규칙은 `%surface` 를 **정의한 자리**에 나온다.

## 3. 미디어 쿼리와 `@extend`

`@media` 안의 선택자가 `@media` **밖**의 `%surface` 를 확장하는 것은 안 된다. 직접 시험하면 이런 에러가 난다.

```text
Error: You may not @extend selectors across media queries.
```

```scss
// 안 되는 예 (강사 주석)
.wide {
    @media (min-width: 768px) {
        @extend %surface;
    }
}
```

해결: 자리표시자와 확장하는 선택자를 **같은 `@media` 블록 안**에 둔다(위 예제의 마지막 블록). 또는 믹스인을 쓴다.

## 4. 믹스인과 `@extend` 고르기

| 상황 | 쓸 것 |
|---|---|
| 선택자마다 색 · 간격 등 값이 다르다 | 믹스인 |
| 인자가 없고 선언이 똑같다 | `%자리표시자` + `@extend` |
| 미디어 쿼리 안에서 밖의 묶음을 가져오고 싶다 | 믹스인 |

강사 권장: `@extend` 는 선택자끼리 이어지므로 여러 파일에 넓게 쓰지 말고, **같은 파일의 `%자리표시자`** 로 범위를 좁힌다.
