# 04-17. Animation (3) 단축 속성 (11일차)

## 원본
- `2026-12-14 | 11일차/1. CSS 파일/14) animation 속성/(3) animation - 단축 속성/css/index.css` — 모양과 강사 주석
- `2026-12-14 | 11일차/1. CSS 파일/14) animation 속성/(3) animation - 단축 속성/index.html` — 화면 뼈대

## CSS (주석까지 그대로)
```css
.childBox1 {
    background-color: blue;
}

/* 
    < animation >

- animation-name 과 animation-duration 은 필수 지정.
- 나머지 속성은 생략 가능하며, 생략 시 기본값이 적용.
- 순서는 일반적인 권장 순서이며, 일부 속성은 순서를 바꿔 작성 가능.
- duration과 delay 는 모두 시간 값이므로 먼저 나오는 시간 값이 duration, 두 번째 시간 값이 delay 로 해석.

일반적 단축 속성 순서 : name   duration   timing-function   delay   iteration-count   direction   animation-fill-mode

*/
.parentBox:hover .childBox1 {
    animation: ani 5s ease-in-out .8s infinite alternate;
}

@keyframes ani {
    0% {
        transform: translate(0, 0) scale(1, 1);
    }

    50% {
        transform: translate(200%, 200%) scale(.5, .5);
        background-color: yellow;
    }

    100% {
        transform: translate(400%, 400%) scale(3, 3);
    }
}
```

## 풀이
`animation: ani 5s ease-in-out .8s infinite alternate;`

| 자리 | 값 | 풀어 쓰면 |
|---|---|---|
| name | `ani` | `animation-name` |
| duration | `5s` | `animation-duration` |
| timing-function | `ease-in-out` | `animation-timing-function` |
| delay | `.8s` | `animation-delay` |
| iteration-count | `infinite` | `animation-iteration-count` |
| direction | `alternate` | `animation-direction` |
| fill-mode | (생략) | `animation-fill-mode: none` |

## 강사 규칙
- 이름과 duration 은 꼭 적는다. 나머지는 생략하면 기본값.
- 순서는 권장 순서일 뿐이지만 **시간은 먼저가 duration, 뒤가 delay**.
- 한 지점에 여러 속성을 함께 바꿀 수 있다(50% 에서 `transform` 과 `background-color`).
- `infinite alternate` = 갔다가 되돌아오기를 끝없이.

HTML 의 `<title>` 은 `aanimation` 으로 오타다.
