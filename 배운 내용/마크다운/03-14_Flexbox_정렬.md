# 03-14 Flexbox ② 정렬 — align-items · align-self · justify-content · align-content

## 1. 원본 파일

폴더: `2026-12-10 | 9일차/1. CSS 파일/11) Layout/(3) Flexbox/`

| 파일 (`index.html` · `css/index.css`) | 보여 주는 것 |
|---|---|
| `4> align-items & align-self/` | 교차축 정렬 (전체 / 하나만). `align-self` 는 실제 코드 |
| `5> justify-content/` | 주축 정렬. 값은 모두 (주석 코드) |
| `6> align-content/` | 여러 줄일 때 줄끼리의 정렬. 값은 모두 (주석 코드) |

`justify-content: center` 는 `8> Four-Side`, `space-evenly` 는 `9> width(height) 와 flex-basis 차이` 에서 실제로 쓰인다.

## 2. 한눈에

| 속성 | 어디에 | 무엇을 | `row` 일 때 |
|---|---|---|---|
| `justify-content` | 부모 | **주축** 정렬 · 배치 | 가로 |
| `align-items` | 부모 | **교차축** 정렬 (한 줄 안에서) | 세로 |
| `align-self` | 자식 | 교차축에서 **나만** 다르게 | 세로 |
| `align-content` | 부모 | **여러 줄(다중 주축)끼리**의 정렬 | 세로 |

`flex-direction: column` 이면 가로 · 세로가 서로 바뀐다.

## 3. 속성 하나하나

### 3-1. `align-items` — `4>`

| 값 | 뜻 |
|---|---|
| `stretch` | 기본값. **크기를 안 준 항목**을 컨테이너에 맞게 늘임 (실제 코드) |
| `start` · `end` | 시작 쪽 · 끝 쪽 (주석 코드) |
| `center` | 가운데 (`8> Four-Side` 에서 실제 코드) |
| `baseline` | 글자 밑줄선 맞춤 (주석 코드) |

```css
.container1 div:not(:first-child) {
    height: 50px;
}

.container1:hover {
    align-items: stretch;
    /* align-items: start; */
    /* align-items: end; */
    /* align-items: center; */
    /* align-items: baseline; */
}
```

`div:not(:first-child)` = 첫째가 아닌 `div`. 첫째만 높이가 없어 `stretch` 에 늘어나는 것을 견준다.

> ⚠ 주석 오타 `aling-items`.

### 3-2. `align-self` — `4>` (실제 코드)

```css
.container3 .item1 {
    align-self: end;
}

.container3 .item2 {
    align-self: center;
}

.container3:hover .item1 {
    align-self: start;
}
```

### 3-3. `justify-content` — `5>`

| 값 | 놓이는 꼴 |
|---|---|
| `flex-start` | 시작선부터 (기본값) `■■■······` |
| `flex-end` | 끝선에 붙임, 순서는 그대로 `······■■■` |
| `center` | 가운데 `···■■■···` |
| `space-between` | 양 끝에 붙이고 사이를 똑같이 `■···■···■` |
| `space-around` | 항목마다 둘레를 똑같이. 사이가 가장자리의 **2배** `·■··■··■·` |
| `space-evenly` | 사이와 가장자리 모두 똑같이 `··■··■··■··` |

- 항목들이 이미 주축을 가득 채우고 있으면 뜻이 없다.
- 이 공간은 마진이 아니라 Flexbox 가 따로 만드는 공간이다.
- `wrap` 으로 줄이 여러 개면 **줄마다 따로** 정렬된다(`.container2`, 항목 `width: 40%`).

### 3-4. `start` 와 `flex-start` 의 차이 (주석 코드)

| 값 | `-reverse` 방향일 때 |
|---|---|
| `start` / `end` | 그대로. 왼쪽이 start, 오른쪽이 end (절대평가) |
| `flex-start` / `flex-end` | 뒤집힌다. 오른쪽이 start (상대평가) |

`align-content` 도 같다(위 · 아래로 바꿔 읽으면 된다).

### 3-5. `align-content` — `6>`

```css
.flex {
    width: 500px;
    height: 200px;
    border: 1px solid;

    display: flex;
    flex-wrap: wrap;
}
```

값: `stretch` · `flex-start` · `flex-end` · `center` · `space-between` · `space-around` · `space-evenly` · `start` · `end`. 뜻은 `justify-content` 와 거의 같고 `stretch` 는 줄들을 컨테이너에 맞게 늘인다.

- `flex-wrap: wrap` 이 켜져 있으면 **실제로는 한 줄뿐이어도** 듣는다. (`nowrap` 이면 듣지 않는다 `(보충 · 수업 자료에 없음)`)
- 컨테이너에 남는 높이가 있어야 차이가 보인다.

> ⚠ `6>` 의 `/* align-content: stretch; ` 줄은 `*/` 가 빠져 다음 줄까지 한 주석으로 묶여 있다. 동작에는 문제가 없지만, 켜 볼 때 헷갈린다.

## 4. 본뜰 조각

```css
/* 한가운데 (8> Four-Side Positioning 의 실제 코드) */
display: flex;
align-items: center;
justify-content: center;
```

```css
/* 양 끝으로 벌리기 — 로고는 왼쪽, 메뉴는 오른쪽 */
.flex {
    display: flex;
    justify-content: space-between;
    align-items: center;
}
```

둘째 조각은 자료의 값들을 모은 것이다. 로고 · 메뉴로 쓴 예는 7~9일차 자료에 없다 `(보충 · 수업 자료에 없음)`.

## 5. 코드 버릇

- 고를 수 있는 값을 모두 주석으로 줄 세워 두고 하나씩 켠다.
- 클래스 이름에 값 이름을 그대로 쓰기도 한다: `<div class="flex container3 flex-start">`.
