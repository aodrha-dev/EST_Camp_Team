# 04-16. Animation (2) delay, iteration-count, direction, timing-function, fill-mode / rotate, scale (11일차)

## 원본
- `2026-12-14 | 11일차/1. CSS 파일/14) animation 속성/(2) animation- delay, iteration-count, direction, timing-function, fill-mode - rotate, scale/css/index.css` — 모양과 강사 주석
- `2026-12-14 | 11일차/1. CSS 파일/14) animation 속성/(2) animation- delay, iteration-count, direction, timing-function, fill-mode - rotate, scale/index.html` — 화면 뼈대

## HTML
```html
  <div class="parentBox">
    <div class="childBox1">BOX1</div>
    <div class="childBox2">BOX2</div>
    <div class="childBox3">BOX3</div>
    <div class="childBox4">BOX4</div>
    <div class="childBox5">BOX5</div>
  </div>
```

## CSS (주석까지 그대로)
```css
.parentBox {
    background-color: antiquewhite;
    width: 400px;
    height: 500px;
}

.parentBox div {
    width: 100px;
    height: 100px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: aqua;
    font-weight: bold;
}

/* ========================================================================================================== */

.childBox1 {
    background-color: blue;
}

/* 
    < animation-delay >

- 지정된 시간 이후에 애니메이션 동작이 실행되도록 지정.
  음수값 지정도 가능하며, 이때에는 이미 지정한 시간동안 이미 동작이 실행된
  상태로 간주되어 실행즉시 연결되어 실행.
*/
.parentBox:hover .childBox1 {
    animation-name: rotate1;
    animation-duration: 10s;

    /* animation-delay: -2.5s; */
}

/* 
    < rotate >

- 2D 에서의 회전. ( 양수 deg : 시계방향 회전, 음수 deg : 반시계방향  회전 )
*/
@keyframes rotate1 {
    0% {
        transform: rotate(0deg);
    }

    25% {
        transform: rotate(-90deg);
    }

    50% {
        transform: rotate(180deg);
    }

    75% {
        transform: rotate(-270deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

/* ========================================================================================================== */

.childBox2 {
    background-color: red;
}

/* 
    < animation-iteration-count >

- 애니메이션 실행 횟수 지정.
*/
.parentBox:hover .childBox2 {
    animation-name: rotate2;
    animation-duration: 10s;
    animation-delay: 1s;

    animation-iteration-count: 3;
}

/* 
    < rotateX >

- 3D 에서의 X 축을 중심축으로한 회전. ( 여기서 중심축이란, 회전시 움직이지 않는 고정축을 의미 )

===================================================================================================

    < rotateY>

- 3D 에서의 Y 축을 중심축으로한 회전.

*/
@keyframes rotate2 {
    0% {
        transform: rotateX(0deg);
    }

    25% {
        transform: rotateX(90deg);
    }

    50% {
        transform: rotateX(180deg);
    }

    75% {
        transform: rotateX(270deg);
    }

    100% {
        transform: rotateX(360deg);
    }


    /* 0% {
        transform: rotateY(0deg);
    }

    25% {
        transform: rotateY(90deg);
    }

    50% {
        transform: rotateY(180deg);
    }

    75% {
        transform: rotateY(270deg);
    }

    100% {
        transform: rotateY(360deg);
    } */
}

/* ========================================================================================================== */

.childBox3 {
    background-color: yellow;
}

/* 
    < animation-direction >

- 애니메이션에 대한 keyFrames 내에서의 진행 방향 설정.

===================================================================================================

- normal : 애니메이션이 정상적으로(앞으로) 재생. ( 기본값 )
- reverse : 애니메이션이 역방향(역방향)으로 재생.
- alternate - 애니메이션을 먼저 순방향으로 재생한 다음 다시 역방향으로 재생.
- alternate-reverse : 애니메이션이을 먼저 역방향으로 재생한 다음 다시 순방향으로 재생.
*/
.parentBox:hover .childBox3 {
    animation-name: direction;
    animation-duration: 5s;
    animation-delay: 1s;
    animation-iteration-count: infinite;

    animation-direction: normal;
    /* animation-direction: reverse; */
    /* animation-direction: alternate; */
    /* animation-direction: alternate-reverse; */
}

@keyframes direction {
    0% {
        transform: translate(0, 0);
    }

    25% {
        transform: translate(100%, 0);
    }

    50% {
        transform: translate(200%, 0);
    }

    75% {
        transform: translate(300%, 0);
    }

    100% {
        transform: translate(400%, 0);
    }
}

/* ========================================================================================================== */

.childBox4 {
    background-color: darkcyan;
}

/* 
    < animation-timing-function >

- 애니메이션에 대한 속도 모델을 정의.
  keyframes 가 시간에 따른 상태 변화를 결정한다면, animation-timing-function 은
  애니메이션의 진행 속도를 제어하는 목적으로 사용.

===================================================================================================

- ease : 느리게 시작해서 점진적으로 빠르게 진행하다가 천천히 끝나는 애니메이션을 지정 ( 기본값 )
- linear : 처음부터 끝까지 동일한 속도로 애니메이션을 지정.
- ease-in : 느린 시작으로 애니메이션을 지정.
- ease-out : 느린 끝의 애니메이션을 지정.
- ease-in-out : 시작과 끝이 느린 애니메이션을 지정.
*/

.parentBox:hover .childBox4 {
    animation-name: rotate3;
    animation-duration: 5s;
    animation-delay: 1s;
    animation-iteration-count: infinite;
    animation-direction: alternate;

    animation-timing-function: ease;
    /* animation-timing-function: linear; */
    /* animation-timing-function: ease-in; */
    /* animation-timing-function: ease-out; */
    /* animation-timing-function: ease-in-out; */
}

/* 
    < rotateZ >

- 3D rotateX 또는 rotateY 가 적용된 상태에서의 Z축 기울기(평면상에서의 기울기) 설정.
  rotateX 또는 rotateY 가 적용되지 않은 상태에서는 rotate 와 동일하게 동작.

===================================================================================================

    < scale >

- 확대 축소 배율 지정.

형식  :  scale( 너비 배율, 높이 배율 )

===================================================================================================

※ transform 속성은 아래와같이 다중 지정 가능.

*/
@keyframes rotate3 {
    0% {
        transform: rotateX(0deg) rotateZ(0deg) scale(1, 1);
    }

    25% {
        transform: rotateX(90deg) rotateZ(90deg) scale(0, 0);
    }

    50% {
        transform: rotateX(180deg) rotateZ(180deg) scale(2, 2);
    }

    75% {
        transform: rotateX(270deg) rotateZ(270deg) scale(3, 4);
    }

    100% {
        transform: rotateX(360deg) rotateZ(360deg) scale(5, 2);
    }
}

/* ========================================================================================================== */

.childBox5 {
    background-color: blueviolet;
}

/* 
    < animation-fill-mode>

- 애니메이션에 대한 동작 시작전 초기 상태와 동작후의 최종 상태를 설정.

=====================================================================================================================

- none : 애니메이션이 재생되지 않을 때(delay 로 인한 대기중 일때), 애니메이션이 적용되기 전의 초기 상태 유지.( 기본값 )

- forwards : 애니메이션이 종료된 후에도 애니메이션의 최종 프레임 상태 유지.

- backwards : 애니메이션이 재생되기 전에도 애니메이션의 첫 번째 프레임의 스타일을 적용.

- both : forwards 와 backwards 의 효과를 모두 적용.
*/
.parentBox:hover .childBox5 {
    animation-name: move;
    animation-duration: 5s;
    animation-delay: 1s;

    animation-fill-mode: none;
    /* animation-fill-mode: forwards; */
    /* animation-fill-mode: backwards; */
    /* animation-fill-mode: both; */
}

@keyframes move {
    0% {
        transform: translate(100%, -100%);
    }

    25% {
        transform: translate(200%, -200%);
    }

    50% {
        transform: translate(300%, -300%);
    }

    75% {
        transform: translate(400%, -400%);
    }

    100% {
        transform: translate(500%, -300%);
    }
}
```

## animation 속성 정리
| 속성 | 코드에서 쓴 값 | 주석에만 있는 값 | 뜻 |
|---|---|---|---|
| `animation-delay` | `1s` | `-2.5s` | 기다리는 시간. 음수면 이미 그만큼 지난 상태에서 바로 시작 |
| `animation-iteration-count` | `3`, `infinite` | | 횟수, 끝없이 |
| `animation-direction` | `normal`, `alternate`(rotate3) | `reverse`, `alternate-reverse` | 앞으로 / 거꾸로 / 왕복 / 거꾸로 시작하는 왕복 |
| `animation-timing-function` | `ease` | `linear` `ease-in` `ease-out` `ease-in-out` | 속도 곡선 |
| `animation-fill-mode` | `none` | `forwards` `backwards` `both` | 시작 전 · 끝난 뒤의 모습 |

`fill-mode`: `none` 원래 모습 · `forwards` 끝난 뒤 마지막 장면 유지 · `backwards` 기다리는 동안 첫 장면을 미리 적용 · `both` 둘 다.

## transform 함수 정리
| 함수 | 뜻 |
|---|---|
| `rotate(90deg)` | 평면 회전. 양수 시계 방향, 음수 반시계 방향 |
| `rotateX(90deg)` | 가로축을 고정하고 앞뒤로 넘어가듯 회전. 90도에서는 안 보인다 |
| `rotateY(90deg)` | 세로축을 고정하고 회전(문 열리듯). **주석에만 있음** |
| `rotateZ(90deg)` | 단독이면 `rotate` 와 같음. X · Y 회전과 함께 쓰면 기울기 |
| `scale(가로배율, 세로배율)` | 확대 · 축소. `1` 이 원래 크기, `0` 이면 사라짐 |
| `translate(가로, 세로)` | 이동 |

- 여러 개는 **공백으로** 이어 쓴다: `transform: rotateX(90deg) rotateZ(90deg) scale(0, 0);` 쉼표를 넣지 않는다.
- (보충 · 수업 자료에 없음) `transform` 을 두 번 선언하면 뒤의 것만 남는다. 그래서 한 줄에 모두 적는다.

## 덧붙임
- `rotate1` 은 0 → -90 → 180 → -270 → 360 이라 한 바퀴 도는 게 아니라 방향을 바꿔 가며 크게 흔들린다.
- `.childBox3` 의 `animation-name: direction` 은 속성이 아니라 `@keyframes direction` 의 이름이다.
- 주석의 "애니메이션이을", "keyFrames" 는 오타다. 코드에서는 `@keyframes` 로 쓴다.
