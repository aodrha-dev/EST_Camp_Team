# 02-24 `vertical-align` — 이미지와 테이블의 세로 정렬

## 1. 원본
모두 `2026-12-07 | 6일차/1. CSS 파일/8) Text 관련 속성(여기부터 css 파일 지정)/(7) vertical-align/` 아래.
- `1> 이미지의 수직 정렬/index.html` · `css/index.css`
- `2> 테이블 내에서의 수직 정렬(border-collapse)/index.html` · `css/index.css`

## 2. 개념
글자를 기준으로, 높이가 다른 인라인 · 인라인 블럭 요소의 **세로 위치**를 정한다. 정렬할 요소(예: `img`) **자신에게** 준다.
| 값 | 뜻 (강사 설명) |
|---|---|
| `baseline` (디폴트) | 글자의 기준선에 이미지 아래를 맞춤 |
| `bottom` | 글자 bottom 에 이미지 아래를 맞춤 |
| `top` | 글자 top 에 이미지 위를 맞춤 |
| `middle` | 글자 가운데에 이미지 가운데를 맞춤 |
| 길이(`-20px`) | 기준선에서 그만큼 위로(양수) · 아래로(음수) |
| 백분율(`100%`) | **자기 line-height** 의 그 비율만큼 위로 |

(보충 · 수업 자료에 없음) `top` · `bottom` 은 정확히는 글자가 아니라 그 **줄 전체**의 위 · 아래 끝이 기준이다.

```css
div {
    border: blue solid 2px;
    margin-bottom: 5px;
    font-size: 20px;
}

img {
    width: 150px;
    height: 100px;
}

.vertical_baseline {
    vertical-align: baseline;
}

/*
    < bottom >

- 텍스트의 bottom 위치를 기준으로 이미지의 하단 부분부터 표시.
*/
.vertical_bottom {
    vertical-align: bottom;
}

/*
    < top >

- 텍스트의 top 위치를 기준으로 이미지의 상단 부분부터 표시.
*/
.vertical_top {
    vertical-align: top;
}

/*
    < middle >

- 텍스트의 middle 위치를 기준으로 이미지의 상단과 하단 방향으로 공평하게 분배되어 표시.
*/
.vertical_middle {
    vertical-align: middle;
}

/*
    vertical-align 에 px 단위를 지정하면 해당 요소의 기준선(baseline)을
    부모 요소의 기준선보다 지정한 길이만큼 위쪽으로 이동.

    음수로 지정한 경우에는 기준선보다 아래쪽으로 이동. ( 부모 컨테이너의 밑 부분에 붙어버림 )
    단, 이미지와 텍스트가 함께 배치된 경우 vertical-align 은 이미지의 수직 위치를 조정하므로,
    이미지의 위치 변화에 따라 주변 텍스트와의 상대적인 수직 배치도 달라짐.

    부모 요소의 높이나 overflow 설정에 따라 이미지가 부모 영역을 벗어나 표시될 수도 있음.
*/
.vertical_length {
    vertical-align: -20px;
}

/*
    vertical-align 에 %를 지정하면 해당 요소의 기준선(baseline)을 부모 요소의 기준선보다
    해당 요소 자신의 line-height 를 기준으로 계산한 비율만큼 이동.
    따라서 100% 는 해당 요소의 line-height 만큼 위쪽으로 이동.
*/
.vertical_percent {
    vertical-align: 100%;
}

/* 높이가 결정된 부모요소 내에서의 텍스트 수평, 수직 정렬. */
p {
    border: blue solid 2px;
    font-size: 20px;
    margin-bottom: 5px;
    height: 200px;

    text-align: center;
    line-height: 200px;
}
```
```html
<div>
    vertical-default
    <img src="image/Baekdusan.GIF" alt="백두산 이미지">
</div>

<div>
    vertical-baseline
    <img class="vertical_baseline" src="image/Baekdusan.GIF" alt="백두산 이미지">
</div>

<div>
    vertical-botttom
    <img class="vertical_bottom" src="image/Baekdusan.GIF" alt="백두산 이미지">
</div>

<div>
    vertical-top
    <img class="vertical_top" src="image/Baekdusan.GIF" alt="백두산 이미지">
</div>

<div>
    vertical-middle
    <img class="vertical_middle" src="image/Baekdusan.GIF" alt="백두산 이미지">
</div>

<div>
    vertical-length
    <img class="vertical_length" src="image/Baekdusan.GIF" alt="백두산 이미지">
</div>

<div>
    vertical-percent
    <img class="vertical_percent" src="image/Baekdusan.GIF" alt="백두산 이미지">
</div>

<p>
    높이가 결정된 부모요소 내에서의 텍스트 수평, 수직 정렬
</p>

<p>
    <img src="image/Baekdusan.GIF" alt="백두산 이미지">
</p>
```

### 이미지 아래 빈틈 없애기 (자주 쓰는 것)
이미지는 디폴트 `baseline` 이라 부모 상자 아래에 **틈**이 생긴다. `vertical-align` 을 `top` · `middle` · `bottom` 중 하나로 주면 사라진다.

### 높이가 정해진 상자에서 이미지 가운데
부모: `text-align: center; line-height: (height 와 같은 값);` 이미지: `vertical-align: middle;` — `p>img` 안의 이 줄은 주석이다. 기준은 늘 **글자**다.

`border: blue solid 2px` 처럼 두께 · 모양 · 색의 순서는 바뀌어도 된다.

## 3. 테이블
```css
td,
th {
    /*
        테이블의 테두리 라인을 지정할 때 table 자체에 보더를 적용하면 외곽 테두리 라인만
        적용되는데 반해, th 나 td 태그에 보더라인을 적용시키면, 각 요소마다 테두리가 적용되어
        전체적인 테두리 완성 가능.
    */
    border: solid 2px red;
    width: 150px;
}

th {
    color: blue;
}

td {
    height: 100px;
    text-align: center;
}

.ver-top {
    vertical-align: top;
}

.ver-middle {
    vertical-align: middle;
}

.ver-bottom {
    vertical-align: bottom;
}
```
```html
<table>
    <thead>
        <tr>
            <th>top</th>
            <th>middle</th>
            <th>bottom</th>
        </tr>
    </thead>

    <tbody>
        <tr>
            <td class="ver-top">수직 상단 정렬</td>
            <td class="ver-middle">수직 중간 정렬</td>
            <td class="ver-bottom">수직 하단 정렬</td>
        </tr>
    </tbody>
</table>
```

- 칸(`td`) 안에서는 `vertical-align: top / middle / bottom` 으로 내용의 세로 위치를 정한다. 가로는 `text-align`.
- 테두리를 `table` 에만 주면 바깥 줄만 생긴다. **`td, th` 에 줘야** 칸마다 생긴다.

### `border-collapse` (주석으로만 나옴)
| 값 | 뜻 |
|---|---|
| `separate` | 칸마다 테두리가 떨어져 있음(디폴트) |
| `collapse` | 칸 사이 간격을 없애고 테두리를 하나로 합침 |

`table { border-collapse: collapse; }` — 반드시 **`table` 태그에** 준다.

강사 주석에 "테이블은 블럭 요소" 라고 되어 있다. (보충 · 수업 자료에 없음) 한 줄을 차지하는 것은 같지만 `display` 값은 `table` 이고, 너비는 가로 전체가 아니라 **내용만큼**이다.
