# 03-09 쌓임맥락(Stacking context) 과 z-index

## 1. 원본 파일

`2026-12-09 | 8일차/1. CSS 파일/11) Layout/(2) 포지셔닝(Positioning)/5> 쌓임맥락(Stacking context)/index.html` · `css/index.css`

CASE 1~7 로 "겹쳤을 때 누가 위인가" 를 견준다. 이 파일은 거의 모두 **실제로 켜진 코드**다.

## 2. 개념 (강사 주석)

- **쌓임맥락**: 가상의 z 축으로 요소를 3차원처럼 생각하는 것. `position` 이 `static` 이 아니면서 `z-index` 가 `auto` 가 아닌 요소에 생긴다.
- **`z-index`**: `position`(relative · absolute · fixed)이 있어야 듣는다. 단위 없는 정수, 음수도 된다. 큰 값이 위. 값이 같으면 **나중에 나온 요소가 위**.

### 네 가지 규칙

1. `position` 이 없거나 `static` 이면 `z-index` 를 써도 소용없다.
2. **자식의 z 값은 부모 안에서만 뜻이 있다.** 부모가 삼촌(부모의 형제)보다 낮으면 자식이 100 이어도 삼촌 아래다.
3. 부모가 `auto` 면 자식이 부모 안에 갇히지 않고 **부모의 형제들과 직접 견준다.**
4. 부모 값이 아무리 커도 부모는 자식 위로 올 수 없다. 다만 부모가 `auto` 이고 자식이 음수면 자식이 부모 뒤로 간다. (부모에 `transform` 이 있으면 `auto` 여도 자식이 뒤로 갈 수 없다)

> ⚠ 자료는 기본값을 `auto(0)` 이라고 묶어 쓰지만 **`auto` 와 `0` 은 다르다.** 높이는 같게 취급되나 `z-index: 0` 은 자식을 가두고(규칙 2), `auto` 는 가두지 않는다(규칙 3). 규칙 3 · 4 를 쓰려면 `auto` 여야 한다. CASE 7 도 `z-index: auto` 로 쓴다. `(보충 · 수업 자료에 없음)`

## 3. CASE 별

공통 색: `.first` yellow, `.second` turquoise, `.third` · `.second_child` violet.

| CASE | 핵심 코드 | 결과 |
|---|---|---|
| 1 | `.case1 div { margin-top: -30px; }` (모두 static) | 배경끼리 · 글자끼리 따로 쌓인다. **글자는 모든 배경 위**에 온다 |
| 2 | 셋 다 `position: relative`, `top: -20px` · `-40px` | 배경과 글자가 한 덩어리로, 나중 것이 앞 것을 통째로 덮는다 |
| 3 | `.first` · `.third` 만 relative, `.second` 는 static | **static 이 아닌 것이 늘 static 위** |
| 4 | relative + `z-index: 3 / 2 / 1` | 순서와 상관없이 z 값대로. 첫째가 맨 위 |
| 5 | `.first` 3, `.second` 2, `.second_child` **100** | 자식이 100 이어도 부모가 2 라서 `.first` 아래 |
| 6 | `.first` 2, `.second` **5**, `.second_child` 1 | 부모가 5 여도 자식(1)은 부모 위에 보인다 |
| 7 | `.first` 2, `.second` **auto**, `.second_child` 3 | 부모가 `auto` 라 자식 3 이 `.first` 2 와 직접 견줘 위로 온다. `z-index: -1`(주석 코드)이면 부모 뒤로 간다 |

```css
.case4 .first {
    position: relative;
    /* top: 30px; */
    z-index: 3;
}

.case4 .second {
    position: relative;
    top: -20px;
    z-index: 2;
}

.case4 .third {
    position: relative;
    bottom: 50px;
    top: -40px;
    z-index: 1;
}
```

`.case4 .third` 처럼 `top` 과 `bottom` 을 함께 주면 `top` 이 이긴다.

## 4. 주의점

- `z-index` 가 안 들으면 ① `position` 이 있는지 ② **부모의 `z-index`** 가 낮지 않은지 차례로 본다.
- `(보충 · 수업 자료에 없음)` flex 컨테이너의 바로 아래 자식은 `position` 없이도 `z-index` 가 듣는다. 자료에서는 안 다룬다.

## 5. 뼈대

```html
<div class="case5">
    <div class="first">5 - 첫 번째 요소--------</div>
    <div class="second">5 - 두 번째 요소-----
        <div class="second_child">
            5 - 두 번째의 자식요소--
        </div>
    </div>
</div>
```

## 6. 코드 버릇

- `.case5 .second` 처럼 **구역 클래스 + 자식 클래스**로 같은 이름을 구역마다 다르게 꾸민다.
- `body>div` : `body` 바로 아래 `div` 만. `div div` : `div` 안의 모든 `div`.
- 글자 크기에 `20pt` 단위를 쓴 유일한 파일.
