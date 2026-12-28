# 03-05 box-sizing — 패딩을 줘도 너비가 안 변하게

## 1. 원본 파일

`2026-12-08 | 7일차/1. CSS 파일/10) Box Model/(6) box-sizing/index.html` · `css/index.css`

부모 상자를 보더 포함 **410px** 로 유지하고 싶을 때 생기는 문제를 다섯 단계로 보여 준다.

## 2. 개념

| 값 | `width` · `height` 가 뜻하는 범위 |
|---|---|
| `box-sizing: content-box` | 컨텐트까지만 (**기본값**). 패딩 · 보더가 바깥으로 더해진다 |
| `box-sizing: border-box` | 보더까지 모두. 패딩 · 보더를 늘리면 컨텐트가 줄어든다 |

## 3. 단계별 (강사 주석)

공통:

```css
p {
    margin: 0;
}

.parentBox {
    background-color: antiquewhite;
    width: 400px;
    border: solid 5px red;
    text-align: justify;
    word-break: break-all;
    margin: auto;
}
```

| 단계 | 코드 | 전체 너비 | 문제 |
|---|---|---|---|
| 1 `.p1box` | 패딩 없음 | 400 + 5×2 = 410px | 없음 |
| 2 `.p2box` | `padding: 20px` | 400 + 40 + 10 = **450px** | 정한 너비를 넘는다 |
| 3 `.p3box` | `width: 360px; padding: 20px` | 360 + 40 + 10 = 410px | 패딩을 바꿀 때마다 너비도 다시 계산해야 한다 |
| 4 `.p4box p` | 자식 `p` 에 `padding: 20px` | 410px | 자식이 여럿이면 하나하나 패딩을 줘야 한다 |
| 5 `.p5box:hover` | `box-sizing: border-box; width: 410px` | **410px** | 해결 |

```css
.p5box {
    box-sizing: content-box;
    padding: 20 px;
}

.p5box:hover {
    box-sizing: border-box;
    width: 410px;
}
```

> ⚠ **자료의 틀린 곳**: `.p5box` 의 `padding: 20 px;` 는 숫자와 단위 사이가 떨어져 있어 **무효**다. 브라우저가 이 줄을 버리므로 패딩이 0 이 되고, 제목의 "content-box … = 450px" 와 달리 실제 너비는 410px 이다(크롬에서 재서 확인). 그래서 마우스를 올려도 너비가 그대로다. `padding: 20px;` 로 붙여 써야 제목대로 450px → 410px 로 바뀐다.

## 4. 주의점 · 권장 습관

- 숫자와 단위는 붙여 쓴다.
- 이후 강의의 상자는 `box-sizing: border-box` 를 자주 쓴다. 예: `8일차 1> fixed` 의 `.box { width: 100px; height: 100px; border: 1px solid red; box-sizing: border-box; }`.
- 레이아웃 칸(너비가 정해진 칸)에는 `border-box` 를 주면 패딩 · 보더 때문에 칸이 밀려나지 않는다.
- `* { box-sizing: border-box; }` 로 한꺼번에 거는 꼴은 **7~9일차 자료에는 안 나온다.** 이 자료에서는 필요한 요소에만 준다.

## 5. 뼈대

```html
<div class="parentBox p5box">
    <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. ...
    </p>
</div>
```

## 6. 코드 버릇

- 높이는 `height` 를 안 주고 내용이 정하게 둔다. 주석: "높이는 내부 컨텐트에 의해 자동으로 결정되도록".
- 제목(`<h2>`)에 계산식을 그대로 적어 화면에서 확인한다.
