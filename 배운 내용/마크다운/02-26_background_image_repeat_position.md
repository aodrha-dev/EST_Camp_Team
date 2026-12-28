# 02-26 `background-image` · `background-repeat` · `background-position`

## 1. 원본
- `2026-12-07 | 6일차/1. CSS 파일/9) background/(1) background-image, background-repeat, background-position/index.html` · `css/index.css`

## 2. 속성
| 속성 | 값 | 뜻 |
|---|---|---|
| `background-image` | `url(경로)` | 배경 이미지. 경로는 **CSS 파일 기준** |
| `background-repeat` | `repeat` | 가로 · 세로로 되풀이(디폴트) |
| | `no-repeat` | 한 번만 |
| | `repeat-x` | 가로로만 |
| | `repeat-y` | 세로로만 |
| `background-position` | `가로 세로` | 가로 `left` `center` `right`, 세로 `top` `center` `bottom`. `px` `%` `em` 도 됨 |

```css
.bg_image {
    border: 1px solid blue;
    width: 300px;
    height: 300px;
    margin-bottom: 10px;

    /*
        < background-image >

    - url 함수에 경로를 지정하여 백그라운드 이미지 지정.
    */
    background-image: url(../image/hamburger_img.JPG);
}

/*
    < background-repeat >

- 백그라운드 이미지의 반복 여부 지정. 디폴트는 repeat.

※ 이미지 패턴에 대한 전체 이미지가 아닌 부분 조각이미지로 반복하여
   패턴을 완성함으로써 메모리 낭비 최소화.

*/
.repeat {
    background-repeat: repeat;
}

.no-repeat {
    background-repeat: no-repeat;
}

/* repeat-x : 수평 방향으로 이미지 반복. */
.repeat-x {
    background-repeat: repeat-x;
}

/* repeat-y : 수직 방향으로 이미지 반복. */
.repeat-y {
    background-repeat: repeat-y;
}

/*
    < background-position >

- 수평과 수직에 대한 이미지 배치.

형식   -       background-position : 수평 수직;

    - 수평 : left, center, right
    - 수직 : top, center, bottom

※ px, %, em 등의 단위로도 수평, 수직 위치 지정 가능.
*/
.position_cc {
    background-repeat: no-repeat;
    background-position: center center;
    /* background-position: center; */
}

.position_rb {
    background-repeat: no-repeat;
    background-position: right bottom;
}
```
```html
<h2>background-image &amp; background-repeat:repeat</h2>
<div class="bg_image repeat"></div>

<h2>background-image &amp; background-repeat:no-repeat</h2>
<div class="bg_image no-repeat"></div>

<h2>background-image &amp; background-repeat:repeat-x</h2>
<div class="bg_image repeat-x"></div>

<h2>background-image &amp; background-repeat:repeat-y</h2>
<div class="bg_image repeat-y"></div>

<h2>background-image &amp; background-position:center center</h2>
<div class="bg_image position_cc"></div>

<h2>background-image &amp; background-position:right bottom</h2>
<div class="bg_image position_rb"></div>
```

- 내용이 없는 `div` 이므로 **`width` · `height` 를 줘야** 배경이 보인다.
- `background-position: center;` 처럼 하나만 쓰면(주석) 둘 다 가운데.
- 무늬 배경은 큰 그림 대신 **작은 조각을 되풀이**해 메모리를 아낀다.
- 클래스 짜임: 공통 `.bg_image` + 한 가지 일만 하는 `.repeat-x`, `.position_rb`(right bottom).
