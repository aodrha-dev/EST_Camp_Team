# 03-06 float 의 특성과 해지(clear)

## 1. 원본 파일

폴더: `2026-12-09 | 8일차/1. CSS 파일/11) Layout/(1) float/`

| 파일 | 보여 주는 것 |
|---|---|
| `1> float 의 특성/index.html` · `css/index.css` | 왼쪽 · 오른쪽 띄우기, 크기, 여러 개 잇기, 그림을 글이 감싸기 |
| `2> float 의 해지/index.html` · `css/index.css` | `clear`, `::after` 로 해지, 부모 높이 되찾기 |

`1>` 의 `float: left;` · `float: right;` 와 마진 · 너비 줄은 (주석 코드)다. `2>` 에서는 `.float_left` · `.float_right` 가 실제로 켜져 있다.

## 2. 개념 (강사 주석)

- 부모의 왼쪽 또는 오른쪽에 요소를 붙이고, **다른 인라인 내용이 그 둘레를 감싸게** 한다.
- float 요소는 부모의 **컨텐트 영역에 포함되지 않는다.** → 부모가 높이를 모르고, 부모 배경도 안 칠해진다.
- 하지만 화면에서 **보이는 자리(디스플레이 영역)는 차지한다.** 뒤따르는 요소는 남은 가로 자리에 놓인다.
- float 끼리는 그들만의 흐름으로 나란히 이어진다.
- **인라인 블럭 같은 성질**이 되어 `<span>` 에도 너비 · 높이를 줄 수 있고, 안 주면 내용 크기가 된다.
- HTML 의 띄어쓰기 · 줄바꿈에 영향을 받지 않아 **틈 없이 붙는다.** (인라인 블럭의 가로 틈 문제가 없다)

## 3. 속성 하나하나

| 속성 | 값 | 뜻 |
|---|---|---|
| `float` | `left` · `right` | 왼쪽 · 오른쪽으로 띄움 |
| `clear` | `left` · `right` · `both`(주석 코드) | 그쪽 float 을 감싸지 않고 그 아래에서 시작. **블럭요소에만** 듣는다 |
| `content` | `""` | `::after` 로 만드는 가상 요소의 내용. 빈 글자라도 있어야 생긴다 |

### 3-1. 그림을 글이 감싸기 — `1>` 의 5번

```html
<div>
    <img class="left" src="image/Hallasan.JPG" alt="Hallasan">
    <img class="right" src="image/Baekdusan.GIF" alt="Baekdusan">
    <p>
        Lorem ipsum, dolor sit amet ...
    </p>
</div>
```

```css
img {
    width: 150px;
    height: 100px;
}

p {
    text-align: justify;
    word-break: break-all;
}

/* 아래 넷은 주석 코드를 켠 모습 */
.left { float: left; }
.right { float: right; }
img.left { margin-right: 20px; }
img.right { margin-left: 20px; }
```

`img.left` 는 "`img` 이면서 `left` 클래스" (붙여 쓰기).

### 3-2. 해지 — `2>`

```css
.clear_left:hover img+p {
    clear: left;
}

.clear_right:hover img+p::after {
    content: "";
    display: block;
    clear: right;
}
```

- 첫째: 그림 바로 다음 `p` 자체를 그림 아래로 내린다.
- 둘째: 첫 `p` **끝에** 빈 블럭을 만들어 거기서 해지. 첫 `p` 는 그림을 감싸고, 다음 `p` 부터 아래에서 시작한다. HTML 에 뜻 없는 태그를 더하지 않아도 된다.
- 양쪽 다: `clear:both;` (주석 코드, `.clear_both img+p::after`).

### 3-3. 부모가 높이를 되찾게 — `2>` 의 4번

```css
.container {
    background-color: antiquewhite;
    width: 500px;
}

.container div {
    width: 100px;
    height: 100px;
    background-color: green;
    border: solid 1px red;
    text-align: center;
    line-height: 100px;

    /* float: right; */
}

/* .container::after {
  content: "";
  display: block;
  clear:right;
} */

/* .container {
    display: inline-block;
} */
```

- 자식이 모두 float 이면 부모 높이가 0 이 되어 배경이 사라진다(크롬에서 재서 0px 확인).
- 해결 1: 부모에 `::after` 빈 블럭 + `clear` → 높이 100px 로 돌아온다(확인함).
- 해결 2: 부모를 `display: inline-block` 으로 → 해지 없이도 높이를 안다.
- `float: right` 로 세 개를 띄우면 화면 순서가 3 · 2 · 1 로 뒤집힌다(먼저 나온 1 이 가장 오른쪽). `(보충 · 수업 자료에 없음)`

## 4. 강사의 주의점

- **마진은 float 요소 쪽에 준다.** float 요소의 마진은 옆 글과의 거리가 되지만, 감싸는 쪽(비 float)의 마진은 **부모와의 거리**로 재어진다.
- 감싸는 블럭의 너비가 `float 너비 + 자기 내용 너비` 보다 많이 작으면 옆에 못 서고 **아래로 떨어진다** (`.none { width:100px; }` 주석 코드).
- `clear` 는 블럭요소만 된다 → 가상 요소에는 `display: block` 을 꼭 함께 쓴다.

## 5. 본뜰 조각 — float 로 칸 나누기

```css
.container::after {
  content: "";
  display: block;
  clear: both;      /* 자료의 .container 에서는 clear:right, .clear_both 에서는 clear:both */
}
.container div {
    float: left;    /* 자료의 .container 에서는 float: right (주석 코드) */
    width: 100px;
    height: 100px;
}
```

칸 나누기는 뒤에 배운 flex 가 더 쉽다. float 은 **그림 옆에 글 흘리기**에 쓰는 것이 이 자료의 쓰임에 맞는다.

## 6. 코드 버릇

- `2>` 의 CSS 에서는 `div { border: solid 1px red; padding: 10px; }` 를 쓰고 뒤에서 다시 `div { border: none; padding: 0; }` 로 덮는다. 같은 선택자면 **나중 규칙이 이긴다.** 그래서 저장된 상태에서는 1~3번 상자의 빨간 테두리가 보이지 않는다.
- 이 폴더에서는 그림을 HTML 에서 `image/…`, CSS 에서 `../image/…` 로 부른다.
