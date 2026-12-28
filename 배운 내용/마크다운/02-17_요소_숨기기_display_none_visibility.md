# 02-17 요소 숨기기 — `display: none` 과 `visibility`

## 1. 원본
- `2026-12-07 | 6일차/1. CSS 파일/7) display 속성/(2) display(none), visibility(hidden, visible)/index.html` : 제목에 마우스를 올리면 숨은 로고 이미지가 나타난다.

## 2. 차이
| | 자리 | 스크린 리더 | 검색 봇 (강사 설명) |
|---|---|---|---|
| `display: none` | **차지하지 않음** | 읽히지 않음 | 검색 안 됨 |
| `visibility: hidden` | **차지한 채** 숨음 | 읽히지 않음 | 검색 가능 |
| `visibility: visible` | — | — | 디폴트 값 |

(보충 · 수업 자료에 없음) 검색 봇이 숨은 글을 다루는 방식은 검색 엔진마다 다르다.

## 3. 코드
```css
/*
    이미지에 대한 크기는 width 나 height 중 하나만 변경 해도 원본
    이미지에 맞추어 자동으로 다른 속성의 비율이 조정.
*/

img[src="./image/jeep_logo.png"] {
    width: 150px;

    /*
    < display : none >
    - 해당 요소가 컨텐트 영역을 차지하지 않으면서 숨김.
      스크린 리더에 읽히지 않고 봇에 의해 검색도 되지 않음.
    */

    display: none;
}

h2:nth-of-type(1):hover+img {
    display: inline-block;
}

img[src="./image/starbucks_logo.jpg"] {
    width: 200px;

    /*
        < visibility >                                                            - visibility : 가시성

    - hidden : 해당 요소가 컨텐트 영역을 차지한 상태로 숨김.
               스크린 리더에 읽히진 않지만 봇에 의한 검색은 가능.
    - visible : visibility 속성의 디폴트 값.                                     - visible : 보이는
    */

    visibility: hidden;
}

h2:nth-of-type(2):hover+img {
    visibility: visible;
}
```
```html
<h2>JEEP</h2>
<img src="./image/jeep_logo.png" alt="JEEP LOGO">
<p>
    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Officiis ullam fuga rem natus modi non porro alias
    esse
    cum deserunt ut, facere voluptatibus tenetur in ea repellat, asperiores suscipit laborum.
</p>
<hr>

<h2>STARBUCKS</h2>
<img src="./image/starbucks_logo.jpg" alt="JEEP LOGO">
```

- `h2:nth-of-type(1):hover+img` : **올린 요소의 바로 다음 형제**를 바꾸는 꼴. 자바스크립트 없이 "올리면 나타남" 을 만든다. 6일차 예제들이 이 꼴을 계속 쓴다.
- JEEP 은 나타나면서 아래 글이 밀려나고, STARBUCKS 는 자리가 미리 비어 있어 밀리지 않는다.
- 이미지는 `width` 나 `height` **하나만** 바꾸면 비율에 맞춰 나머지가 자동으로 정해진다.
- 다시 보일 때 `display` 는 `inline-block`(이미지의 성질)로 준다.

## 4. 이상한 점
- 스타벅스 이미지의 `alt` 가 `"JEEP LOGO"` 로 잘못 적혀 있다.
- 이 파일만 `<html>` 부터 전체가 한 단계 더 들여써져 있다.
