# 03-13 Flexbox ① 방향 · 줄바꿈 · 간격 · 순서

## 1. 원본 파일

폴더: `2026-12-10 | 9일차/1. CSS 파일/11) Layout/(3) Flexbox/`

| 파일 (`index.html` · `css/index.css`) | 보여 주는 것 |
|---|---|
| `1> flex-direction/` | flex 켜기, 주축 방향 |
| `2> flex 의 기본 특성(flex-wrap, gap)/` | 저절로 늘어남 · 줄어듦, 줄바꿈, 간격 |
| `3> flex-flow & order/` | 방향 + 줄바꿈 한 번에, 순서 바꾸기 |

## 2. 개념 (강사 주석)

- **Flexbox**: `display` 가 `flex` 인 부모 안 자식들의 **정렬과 공간 배분을 1차원으로** 짜는 방법. 1차원 = 한 번에 한 방향(행 또는 열)만.
- **주축**: 자식이 놓이는 방향(`row` 행 / `column` 열). **교차축**: 주축과 엇갈린 방향.
- **컨테이너**(부모)에 주는 속성과 **항목**(자식)에 주는 속성이 나뉜다.

| 부모에 | 자식에 |
|---|---|
| `display` `flex-direction` `flex-wrap` `flex-flow` `gap` `justify-content` `align-items` `align-content` | `order` `align-self` `flex-basis` `flex-grow` `flex-shrink` `flex` |

### 아무것도 안 해도 생기는 성질

1. 항목이 **교차축 방향으로 컨테이너를 채우게 늘어난다.** (높이를 안 줬을 때)
2. 항목 크기의 합이 주축을 넘으면 **넘치지 않게 저절로 줄어든다.** (`nowrap`)
3. 항목 높이가 다르면 **가장 높은 항목에 맞춰** 나머지도 늘어난다. → 카드 높이 맞추기가 공짜

> ⚠ 2번의 "주축의 크기 범위를 넘쳐서 표현되지는 않음" 은 늘 맞지는 않다. 항목은 **자기 글자 한 낱말보다 작게는 줄지 않으므로** 내용이 길면 넘친다(크롬에서 재서 확인). `(보충 · 수업 자료에 없음)`

## 3. 속성 하나하나

### 3-1. `display: flex` / `inline-flex` — `1>`

```css
.flex {
    width: 500px;
    height: 200px;
    border: 1px solid;

    display: flex;
    display: inline-flex;
}
```

- `flex` = 블럭 수준(한 줄 차지), `inline-flex` = 인라인 블럭 수준(내용만큼, 옆으로 놓임).
- 두 줄을 함께 쓰면 **나중 것(`inline-flex`)이 이긴다.** 견줘 보려고 둘 다 둔 것이니 프로젝트에서는 하나만 쓴다.

### 3-2. `flex-direction`

| 값 | 놓이는 방향 | 자료에서 |
|---|---|---|
| `row` | 왼 → 오른 (기본값) | 주석 코드 |
| `row-reverse` | 오른 → 왼. 시작선과 끝선이 바뀜 | 주석 코드 |
| `column` | 위 → 아래 | `2>` `.container2` 등에서 실제 코드 |
| `column-reverse` | 아래 → 위 | 주석 코드 |

> 인라인 방향은 언어마다 다르다. 한국어 · 영어는 왼쪽이 시작선.
> ⚠ 주석 오타: 열을 `colume` 이라 적었다. 맞는 값은 `column`.

### 3-3. `flex-wrap` — `2>`

| 값 | 뜻 |
|---|---|
| `nowrap` | 줄바꿈 안 함, 줄여서 한 줄에 (기본값 · 주석 설명에만 나옴) |
| `wrap` | 넘치면 다음 줄(열)로 |
| `wrap-reverse` | 다음 줄이 **위에** 쌓임. 항목 순서가 아니라 **줄 순서가 뒤집힌다** |

```css
/* 첫 항목은 한 줄 전체, 나머지 둘은 반반 */
.container7 {
    flex-wrap: wrap;          /* 원문은 .container6~9 를 묶어서 지정 */
}

.container7 .item1 {
    width: 100%;
}

.container7 .item2,
.container7 .item3 {
    width: 50%;
}
```

`.container9` 는 같은 것을 `flex-direction: column` + `height: 100% / 50%` 로 세로로 한다.

> ⚠ 제목과 주석의 `flex-warp` 는 오타. 맞는 이름은 `flex-wrap`.

### 3-4. `gap` (주석 코드)

```css
/* gap: 10px; */
```

항목 사이 간격. **부모 flex 컨테이너에 준다.** 바깥 가장자리에는 안 생긴다.
`(보충 · 수업 자료에 없음)` `width: 50%` 두 개 + `gap` 이면 합이 100% 를 넘어 `wrap` 에서 다음 줄로 떨어진다. 이때는 `calc(50% - 5px)` 처럼 간격만큼 뺀다.

### 3-5. `flex-flow` — `3>`

`flex-direction` 과 `flex-wrap` 을 순서대로 한 번에.

```css
.container1 {
    flex-flow: row wrap;
}

.container1:hover {
    flex-flow: row wrap-reverse;
}

.container2 {
    flex-flow: column wrap-reverse;
}
```

### 3-6. `order` — `3>`

```css
.container2:hover .item2 {
    order: 1;
}
```

- 작은 수부터 놓인다. 안 주면 모두 `0`. 같은 수면 HTML 순서.
- 양수 하나만 주면 **맨 뒤로**, 음수 하나만 주면 **맨 앞으로**. `0` 은 뜻이 없다.

## 4. 주의점

- `gap` · `flex-wrap` 은 **부모**에. 자식에 쓰면 아무 일도 없다.
- 높이를 자동으로 하면(`.flex.container5 { width: auto; height: auto; }`) 가장 큰 항목이 줄 높이를 정한다.

## 5. 뼈대 — flex 실습 전체가 같은 꼴

```html
<div class="flex container1">
    <div class="item1">Item1</div>
    <div class="item2">Item2</div>
    <div class="item3">Item3</div>
</div>
```

```css
.item1 { background-color: red; }
.item2 { background-color: blue; }
.item3 { background-color: green; }
.flex div { color: white; }

.flex {
    width: 500px;
    height: 100px;
    border: 1px solid;
    display: flex;
}
```

(색 규칙은 원문에서 여러 줄로 쓰여 있다)

## 6. 코드 버릇

- `flex`(공통) + `container번호`(구역) 클래스를 함께 붙인다. `.flex.container5` 처럼 **붙여 쓰면 두 클래스를 다 가진 요소**이고 점수도 높아 공통 크기를 덮을 수 있다.
