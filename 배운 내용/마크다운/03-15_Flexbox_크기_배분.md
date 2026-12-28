# 03-15 Flexbox ③ 크기 배분 — flex-basis · flex-grow · flex-shrink · flex

## 1. 원본 파일

폴더: `2026-12-10 | 9일차/1. CSS 파일/11) Layout/(3) Flexbox/`

| 파일 (`index.html` · `css/index.css`) | 보여 주는 것 |
|---|---|
| `7> flex-basis, flex-grow, flex-shrink/` | 세 속성을 따로. 모두 (주석 코드) |
| `8> flex/` | 한 번에 쓰는 `flex`, `auto` 와 `0%` 견주기. 1번 · 3번이 실제 코드 |
| `9> width(height) 와 flex-basis 차이/` | 큰 그림을 넣었을 때의 차이. 실제 코드 |

## 2. 세 속성

| 속성 | 뜻 | 기본값 |
|---|---|---|
| `flex-basis` | 항목의 **시작 크기**(주축 방향). row 면 너비, column 이면 높이. `auto` 가 아니면 `width` · `height` 보다 우선 | `auto` |
| `flex-grow` | **남는 공간**을 나눠 갖는 비율 | `0` |
| `flex-shrink` | 넘칠 때 **줄어드는 비율**. 클수록 많이 줄어듦 | `1` |

기본값은 `8>` 주석의 "기본값인 flex: 0 1 auto" 에 나온다.

### 2-1. `flex-basis` (주석 코드)

```css
.container1 .item2 {
    /* flex-basis: 100px; */
    /* width: 200px; */      /* 둘 다 켜면 flex-basis 100px 이 이긴다 */
}

.container1 .item3 {
    /* flex-basis: 50%; */
}
```

### 2-2. `flex-grow` (주석 코드)

`.container2` 에 3 : 2 : 1. 나누는 것은 전체가 아니라 **내용(basis)을 뺀 남은 공간**이다. 그래서 눈에 보이는 너비가 정확히 3:2:1 은 아니다. `item3` 에 `flex-basis:300px` 를 주면 300px 과 다른 항목의 글자 크기를 뺀 나머지를 나눈다.

### 2-3. `flex-shrink` (주석 코드)

`.container3 div { flex-basis: 300px }` 세 개 = 900px 인데 컨테이너는 500px → 넘친 400px 을 1 : 2 : 3 으로 나눠 줄인다.

## 3. `flex` — 한 번에

`flex: grow shrink basis` 순서.

```css
.container1 div {
    flex: 1 0 100px;
}

.container1:hover {
    width: 200px;
}

.container1:hover .item1 {
    flex: 1 1 100px;
}

.container1:hover .item2 {
    flex: 1 2 100px;
}

.container1:hover .item3 {
    flex: 1 3 100px;
}
```

평소(500px): 100px 씩 잡고 남은 200px 을 똑같이. 마우스를 올리면(200px): 넘친 100px 을 1:2:3 으로 줄여 약 **83 / 67 / 50px**(크롬에서 재서 확인).

### 줄여 쓰기 (강사가 "flex emmet" 이라 부른 것)

| 쓰는 꼴 | 풀면 |
|---|---|
| `flex: 1` | `1 1 0%` |
| `flex: 2` | `2 1 0%` |
| `flex: 2 2` | `2 2 0%` |
| 안 씀 | `0 1 auto` |

- `flex: 2` 와 `flex: 2 2 0%` 는 다르다. 숫자 하나면 shrink 는 늘 1.
- `1 1 0` 과 `1 1 0%` 는 보통 똑같이 움직인다.

### `auto` 와 `0%` — `8>` 의 3번 (실제 코드)

```css
.container3 .item1 {
    width: 300px;
    flex: 1 1 auto;
}

.container3 .item2 {
    width: 100px;
    flex: 1 1 0%;
}
```

컨테이너 500px. item1 은 300px 에서, item2 는 0 에서 시작 → 남은 200px 을 반씩 → **400px / 100px** (크롬에서 재서 확인).
`0%` 는 "최종 너비 0" 이 아니라 "나누기 시작할 때 0" 이라는 뜻이고, `width: 100px` 은 무시된다.

**같은 너비 칸을 만들려면 모두 `flex: 1`** (시작이 0 이라 내용 길이와 상관없이 똑같이 나뉜다).

## 4. `width` 와 `flex-basis` 의 차이 — `9>`

```css
.flex {
    width: 1000px;
    height: 600px;
    background-color: antiquewhite;
    margin-bottom: 20px;

    display: flex;
    justify-content: space-evenly;
}

img {
    height: 200px;
}

.flex>* {
    border: 1px solid;
    box-sizing: border-box;
}

.container1 .img1 { width: 300px; }
.container1 .img2 { flex-basis: 300px; }
.container2 .item1 { width: 300px; }
.container2 .item2 { flex-basis: 300px; }
```

```html
<div class="flex container2">
    <div class="item1">
        <img src="image/jeep_logo.png" alt="">
    </div>
    <div class="item2">
        <img src="image/jeep_logo.png" alt="">
    </div>
</div>
```

| | `width` | `flex-basis` |
|---|---|---|
| 성격 | 강제 · 제한 | 처음 크기일 뿐, 유연 |
| 내용이 더 크면 | 칸은 그대로, 내용이 **삐져나옴** | 칸이 내용에 맞게 **늘어남** |
| `column` 으로 바꾸면 | 그대로 너비 | **높이**로 바뀜 |

`.flex>*` : `.flex` 바로 아래 모든 자식.

> `(보충 · 수업 자료에 없음)` 늘어나는 까닭은 flex 항목의 최소 크기가 기본으로 "내용 크기" 이기 때문이다.
> ⚠ 오타: `flex-baiss`, `상항`, `따러서`, HTML 제목의 `flexbasis`.

## 5. 주의점 · 권장 습관

- 고정 너비 칸(옆칸)은 `width` 또는 `flex: 0 0 크기`, 나머지를 채우는 칸(본문)은 `flex: 1`. `0 0` 조합은 자료에 그대로 나오지 않지만 세 값의 뜻으로 만든 것이다 `(보충 · 수업 자료에 없음)`.
- 넓을 때는 같은 비율, 좁을 때는 다르게 줄이기: `7>` 의 4번(주석 코드) = basis 100px + grow 1 씩, 좁아지면 shrink 1 / 2 / 3.
- 그림이 든 칸은 그림에도 크기를 준다(`img { height: 200px; }`).

## 6. 코드 버릇

- 세 속성을 따로 배운 뒤 `flex` 하나로 묶어 쓴다. 마지막 예제들은 모두 `flex` 세 값을 다 적어 뜻이 분명하다.
