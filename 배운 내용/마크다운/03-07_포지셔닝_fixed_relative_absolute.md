# 03-07 포지셔닝(Positioning) — fixed · relative · absolute

## 1. 원본 파일

폴더: `2026-12-09 | 8일차/1. CSS 파일/11) Layout/(2) 포지셔닝(Positioning)/`

| 파일 | 보여 주는 것 |
|---|---|
| `1> 포지셔닝(Positioning) 과 fixed/index.html` · `css/index.css` | 화면에 고정, 옵셋 속성 설명 |
| `2> relative/index.html` · `css/index.css` | 제자리에서 옮기기 |
| `3> absolute/index.html` · `css/index.css` | 기준 부모에 맞춰 놓기 |

`1>` · `2>` 는 `position` 과 옵셋이 모두 (주석 코드)이고, `3>` 은 실제로 켜져 있다.

## 2. 개념 (강사 주석)

**포지셔닝**: 정상적인 문맥 흐름을 벗어난 위치에 요소를 놓거나, 뷰포트가 커지고 작아져도 늘 같은 자리에 두는 등 새로운 문서 흐름을 만드는 것.

| `position` 값 | 흐름에서 자리를 차지? | 기준 | 크기(안 정했을 때) | 스크롤하면 |
|---|---|---|---|---|
| `static` (기본값) | 차지 | — (옵셋 안 먹음) | 원래대로 | 함께 움직임 |
| `relative` | **차지 (원래 자리 그대로)** | **자기 본래 위치** | 원래대로 | 함께 움직임 |
| `fixed` | 안 차지 | **뷰포트(화면)** | 내용만큼 | **화면에 붙어 있음** |
| `absolute` | 안 차지 | **기준이 되는 부모** (`03-08`) | 내용만큼 | 기준과 함께 움직임 |

`static` 은 자료에서 설명 글로만 나오고 코드 값으로 쓰인 적은 없다.

### 옵셋(Offset) 속성

| 속성 | 뜻 |
|---|---|
| `top` | 기준 위쪽에서부터. `bottom` 보다 우선 |
| `left` | 기준 왼쪽에서부터. `right` 보다 우선 |
| `right` | 기준 오른쪽에서부터 |
| `bottom` | 기준 아래쪽에서부터 |

양수 = 기준 **안쪽**으로, 음수 = 기준 **바깥쪽**으로.

## 3. fixed — `1>`

```css
.box {
    width: 100px;
    height: 100px;
    background-color: yellow;
    border: 1px solid red;
    box-sizing: border-box;
    text-align: center;
    line-height: 100px;
    /* position: fixed; */
}
```

| 상자 | 옵셋 (주석 코드) | 놓이는 곳 |
|---|---|---|
| `.b2` | `right:0` | 오른쪽 끝 |
| `.b3` | `bottom:0` | 아래쪽 끝 |
| `.b4` | `right:0; bottom:0` | 오른쪽 아래 구석 |
| `.b5` | `top:200px; left:-50px` | 왼쪽 밖으로 절반 나감 |
| `.b6` | `right:100px; bottom:200px` | 오른쪽에서 100 · 아래에서 200 |

- 부모가 높이를 모르는 점은 float 과 비슷하지만, float 은 서로 나란히 이어지고 **fixed 는 서로 이어지지 않아 같은 자리에 겹친다.**

> ⚠ **자료의 틀린 곳**: 주석은 "옵셋의 기준은 무조건 뷰포트가 아니라 fixed 요소가 처음 표시된 위치에 따라 달라진다", "body 에 마진을 주면 옵셋의 시작 지점이 바뀐다" 고 설명한다. 실제로는 **옵셋을 준 방향은 언제나 뷰포트 끝이 기준**이고, **옵셋을 안 준 방향만 원래 흐름의 자리**에 남는다. `body { margin: 10px; }` 에서 `right: 0` 만 준 상자는 오른쪽은 화면 끝에 딱 붙고 위로만 10px 내려가 있다(크롬에서 재서 확인). 그래서 **고정할 때는 가로 하나 · 세로 하나를 꼭 함께** 준다. `(보충 · 수업 자료에 없음)`

## 4. relative — `2>`

```css
.box {
    display: inline-block;
    /* ...크기 · 색은 위와 같음... */
    /* position:relative; */
}
.b1 { /* left: 300px; */ /* top:50px; */ }
.b2 { /* right: -300px; */ /* top:-50px; */ }
.b3 { /* bottom:-100px; */ /* left:-50px; */ }
.b4 { /* left:200px; */ /* bottom:300px; */ }
```

- 옵셋을 안 주면 `static` 과 똑같이 보인다.
- 옵셋을 주면 **원래 자리는 비워 둔 채** 그림만 옮겨져 다른 요소 위에 떠 보인다.
- 기준이 자기 자리이므로 `left: 300px` 은 "왼쪽에서 300 떨어짐" = 오른쪽으로 이동. `right: -300px` 도 오른쪽으로 이동. `bottom: 300px` 은 위로 이동.

## 5. absolute — `3>`

```css
.box {
    /* ...위와 같음... */
    position: absolute;
}

.b1 {
    left: 0;
}

.b2 {
    right:0;
}

.b3 {
    bottom:0;
}

.b4 {
    right:0;
    bottom:0;
}
```

- fixed 와 성질이 같지만 뷰포트에 고정되지 않고 **기준이 되는 부모**에 맞춰 놓인다. 그래서 스크롤하면 함께 밀려 안 보일 수 있다.
- 기준 부모가 없으면 페이지 첫 화면이 기준이 된다. 이 파일의 `.b3 { bottom: 0 }` 은 긴 글의 맨 끝이 아니라 **첫 화면의 아래쪽**에 놓인다. `(보충 · 수업 자료에 없음)`

> ⚠ `3>` 파일 끝에 `body { margin:10px; */ }` 처럼 짝 없는 `*/` 가 남아 있다. 마진 10px 은 적용되지만 지워야 할 찌꺼기다.
> ⚠ 주석 오타: `Viewpot`, `fiexd`, `fixedx`, `속정`.

## 6. 본뜰 조각

```css
/* 오른쪽 아래에 늘 떠 있는 단추 (1> 의 .b4 를 켠 모습) */
.box {
    width: 100px;
    height: 100px;
    box-sizing: border-box;
    text-align: center;
    line-height: 100px;
    position: fixed;
}
.b4 {
    right: 0;
    bottom: 0;
}
```

상단 고정 메뉴도 같은 원리: `position: fixed; top: 0; left: 0;` + `width: 100%`. fixed 는 안 정하면 내용만큼만 넓어지므로 너비를 준다. 조합 자체는 자료에 없다 `(보충 · 수업 자료에 없음)`.

## 7. 코드 버릇

- 공통 모양은 `.box`, 자리만 `.b1`~`.b6` 으로 나눈다: `<div class="box b4">box4</div>`.
- 글자 한 줄 가운데 맞춤은 `text-align: center` + `line-height` = `height`.
