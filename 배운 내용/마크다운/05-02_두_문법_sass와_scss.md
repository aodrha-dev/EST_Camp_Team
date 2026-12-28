# 05-02 두 문법: .sass 와 .scss

## 1. 원본 파일

| 파일 (`01_Sass/examples/`) | 보여 주는 것 |
|---|---|
| `03_indented_sass_syntax.sass` · `.css` · `.html` | 들여쓰기 문법 |
| `04_scss_syntax.scss` · `.css` · `.html` | 같은 규칙을 SCSS 로 쓴 것 |

두 파일을 컴파일하면 **똑같은 CSS** 가 나온다.

## 2. 비교

| | `.scss` | `.sass` |
|---|---|---|
| 뜻 | Sassy CSS | 들여쓰기 문법 |
| 블록 | 중괄호 `{ }` | 들여쓰기 (Python 처럼) |
| 선언 끝 | 세미콜론 `;` | 없음 |
| 기존 CSS 붙여넣기 | 거의 그대로 됨 (확장자만 `.scss` 로) | 안 됨 |
| 변수 접두사 | `$` | `$` |
| 에디터 | 바로 인식 | 확장 **Sass(.sass only)** 설치 뒤 오른쪽 아래 언어 모드를 Sass 로 바꾸기 |

- 확장자가 문법을 정하므로 한 파일에 섞을 수 없다.
- **수업은 이후 모두 `.scss` 를 쓴다.** 프로젝트도 `.scss` 로 쓴다.

## 3. 나란히 보기

`.sass`:

```sass
$primary: #2563eb

.button
    display: flex
    justify-content: center
    align-items: center
    padding: 12px 20px
    border: 0
    border-radius: 8px
    background: $primary
    color: #fff

    &:hover
        background: #1d4ed8

.card
    border: 1px solid #e2e8f0
    border-radius: 12px
    padding: 16px

    .card-title
        margin: 0
        font-size: 1.25rem
```

`.scss`:

```scss
$primary: #2563eb;

.button {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 12px 20px;
    border: 0;
    border-radius: 8px;
    background: $primary;
    color: #fff;

    &:hover {
        background: #1d4ed8;
    }
}

.card {
    border: 1px solid #e2e8f0;
    border-radius: 12px;
    padding: 16px;

    .card-title {
        margin: 0;
        font-size: 1.25rem;
    }
}
```

둘 다 컴파일하면:

```css
.button {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px 20px;
  border: 0;
  border-radius: 8px;
  background: #2563eb;
  color: #fff;
}
.button:hover {
  background: #1d4ed8;
}

.card {
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 16px;
}
.card .card-title {
  margin: 0;
  font-size: 1.25rem;
}
```

풀이:

- `&:hover` → `.button:hover`
- `.card` 안의 `.card-title` → `.card .card-title` (자손 선택자)
- 글자를 버튼 한가운데 두는 방법: `display: flex` + `justify-content: center` + `align-items: center`

## 4. 주의점

- `.sass` 는 들여쓰기 칸 수가 어긋나면 컴파일 에러가 난다. 직접 시험하면 `Inconsistent indentation, expected 4 spaces.` 가 나온다.
- 확인 실습: 잘 되는 `.css` 를 복사해 확장자만 `.scss` 로 바꿔 컴파일해 본다. 중괄호만 맞으면 그대로 된다.
