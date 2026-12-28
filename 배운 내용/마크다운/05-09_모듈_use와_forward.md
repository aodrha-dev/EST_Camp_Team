# 05-09 모듈: @use 와 @forward

원본 폴더: `01_Sass/examples/11_modules/`

| 파일 | 하는 일 |
|---|---|
| `_colors.scss` | 색 변수(`!default`), 비공개 그림자, `elevated` 믹스인 |
| `_typography.scss` | 글꼴 · 크기 변수 |
| `_components.scss` | `.badge` 규칙. `colors` 를 별칭 `c` 로 사용 |
| `_index.scss` | 위 셋을 `@forward` 로 모음 |
| `main.scss` → `main.css` | `@use "index"` 로 값 쓰기 |
| `configure.scss` → `configure.css` | `@use … with` 로 기본값 바꾸기 |
| `main.html`, `configure.html` | 공통 연습 틀 (05-01) |

## 1. 문법 한눈에

| 문법 | 뜻 |
|---|---|
| `_파일.scss` | 부분 파일(partial). 혼자서는 CSS 로 컴파일되지 않고 불러다 쓰는 파일 |
| `@use "파일";` | 그 파일의 변수 · 믹스인 · 함수 · CSS 불러오기 |
| `@use "파일" as c;` | 별칭 붙이기 → `c.$primary` |
| `@use "파일" as *;` | 접두사 없이 쓰기. 이름이 겹칠 수 있어 비권장 (주석에만) |
| `파일.$변수` | 그 모듈의 변수 |
| `파일.함수()` | 그 모듈의 함수 |
| `@include 파일.믹스인;` | 그 모듈의 믹스인 |
| `@use "파일" with ($변수: 값);` | `!default` 변수의 값을 바꿔서 불러오기 |
| `@forward "파일";` | 받은 것을, 나를 불러오는 쪽으로 다시 넘기기 |
| `@forward "파일" show $a, $b;` | 적은 것만 공개 (주석에만) |
| `@forward "파일" hide $a;` | 적은 것만 빼고 공개 (주석에만) |
| `$-이름`, `$_이름` | 비공개. 그 파일 안에서만 쓴다 |

- 불러올 때 `_` 와 `.scss` 는 생략한다. `@use "colors"` → `_colors.scss`.
- 네임스페이스(접두사)는 기본으로 파일 이름이다.
- 다른 폴더는 상대 경로: `@use "../abstracts" as a;`
- `(보충 · 수업 자료에 없음)` `@use` 는 다른 규칙보다 앞, 파일 맨 위에 써야 한다.

## 2. 부분 파일들

`_colors.scss`:

```scss
$primary: #2563eb !default;
$surface: #f8fafc !default;
$ink: #0f172a !default;
$on-primary: #fff !default;

$-shadow: 0 8px 24px rgb(15 23 42 / 12%);

@mixin elevated {
    box-shadow: $-shadow;
}
```

`_typography.scss`:

```scss
$font-sans: "Segoe UI", sans-serif !default;
$size-body: 1rem !default;
$size-title: 1.5rem !default;
```

`_components.scss`:

```scss
@use "colors" as c;

.badge {
    display: inline-block;
    padding: 4px 10px;
    border-radius: 999px;
    background: c.$primary;
    color: c.$on-primary;
    @include c.elevated;
}
```

`_index.scss` (주석을 뺀 실제 코드):

```scss
@forward "colors";
@forward "typography";
@forward "components";
```

- `$-shadow` 는 비공개라 밖에서 `index.$-shadow` 로 못 쓴다. 에러: `Private members can't be accessed from outside their modules.` 대신 공개 믹스인 `elevated` 로 쓴다.
- `rgb(15 23 42 / 12%)` 는 결과에서 `rgba(15, 23, 42, 0.12)` 로 바뀐다.

## 3. 모아서 쓰기: `main.scss`

```scss
@use "index";

.hero {
    margin: 0;
    padding: 24px;
    background: index.$surface;
    color: index.$ink;
    font-family: index.$font-sans;
    font-size: index.$size-body;

    h1 {
        margin: 0 0 8px;
        font-size: index.$size-title;
    }
}
```

```css
.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background: #2563eb;
  color: #fff;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
}

.hero {
  margin: 0;
  padding: 24px;
  background: #f8fafc;
  color: #0f172a;
  font-family: "Segoe UI", sans-serif;
  font-size: 1rem;
}
.hero h1 {
  margin: 0 0 8px;
  font-size: 1.5rem;
}
```

- `index.$surface` 처럼 부른다. 실제 값은 `_colors.scss` 에 있지만 `_index.scss` 가 넘겨 주었다.
- `.badge` 를 `main.scss` 에 쓰지 않았는데도 결과에 나온다. `@forward "components"` 로 **CSS 규칙까지** 따라왔기 때문.
- `@forward` 한 파일(`_index.scss`) 자신은 그 변수를 쓸 수 없다. 자기도 쓰려면 `@use` 를 따로 적는다.
- `main.scss` 와 `configure.scss` 는 서로 다른 진입 파일이라 따로 컴파일한다.

### `show` / `hide`

`@forward "typography" show $font-sans, $size-body;` 로 바꾸면 `index.$size-title` 을 쓴 곳에서 `Undefined variable.` 에러가 난다(직접 확인). `hide $size-title` 도 같은 효과.

## 4. 기본값 바꾸기: `configure.scss`

```scss
@use "colors" with (
    $primary: #0f766e,
    $surface: #f0fdfa,
);

.theme-sample {
    padding: 16px;
    background: colors.$primary;
    border-color: colors.$surface;
    color: colors.$on-primary;
}
```

```css
.theme-sample {
  padding: 16px;
  background: #0f766e;
  border-color: #f0fdfa;
  color: #fff;
}
```

- `with ( )` 는 함수에 인자를 넘기는 것과 비슷하다. 모듈이 불려 오기 **전에** `!default` 변수 값을 미리 정해 둔다.
- 적지 않은 `$ink`, `$on-primary` 는 원래 기본값 그대로.
- `with` 안에서도 `$` 를 붙이고, 이름은 모듈의 `!default` 변수 이름과 같아야 한다.
- `!default` 가 없는 변수를 바꾸려 하면 에러: `This variable was not declared with !default in the @used module.`

### 자료에서 틀린 곳

강사 주석은 "모듈의 멤버는 외부에서 읽기 전용이라 `colors.$primary : #0f766e;` 같은 대입은 불가"라고 한다. 최신 sass(2.2.0)로 시험하면 **에러 없이 컴파일되고 값도 바뀐다**. 다만 이미 계산이 끝난 규칙은 바뀌지 않으므로, 설정을 바꿀 때는 수업대로 `with` 를 쓰는 것이 맞다.

## 5. 에디터 도움

- `@use "…"` 안의 파일 이름 자동 완성은 VS Code 가 기본으로 해 준다.
- `index.` 뒤의 변수 · 믹스인 자동 완성은 확장 **Some Sass** 가 필요하다.
