# 04-15. Animation (1) name, duration, @keyframes (11일차)

## 원본
- `2026-12-14 | 11일차/1. CSS 파일/14) animation 속성/(1) animation- name, duration - @keyframes/css/index.css` — 모양과 강사 주석
- `2026-12-14 | 11일차/1. CSS 파일/14) animation 속성/(1) animation- name, duration - @keyframes/index.html` — 화면 뼈대

## HTML
```html
    <div class="parentBox">
        <div class="childBox1"></div>
        <div class="childBox2"></div>
        <div class="childBox3"></div>
        <div class="childBox4"></div>
    </div>
```

## CSS (주석까지 그대로)
```css
.parentBox {
    background-color: antiquewhite;
    width: 400px;
}

.parentBox div {
    width: 100px;
    height: 100px;
}

/* ========================================================================================================== */

/* 
    < animation 지정 >

- 애니메이션을 지정할 요소에 animation-name 을 지정하여 해당 명칭을 keyframes 속성에 연동함으로써,
  animation-duration 시간동안 애니메이션 효과가 발생.
  
  ※ keyframes 속성의 코드상 위치 설정은 애니메이션 효과 발생에 영향을 주지 않음.
*/

/* 
    현재 예시에서는 .childBox1 에 특정 이벤트 요소(.hover 와 같은 가상 클래스)를 지정하지 않았고, 이처럼
    별도의 이벤트 발생시점이 걸리지 않으면, 최초 로딩시에만 애니메이션 효과 발생.
*/
.childBox1 {
    background-color: blue;
    animation-name: move1;
    animation-duration: 5s;
}

/* 
    keyframes 에 from, to 지정함으로써, 지정한 duration 시간동안 균일한 애니메이션 효과 발생.
*/
@keyframes move1 {
    from {
        margin-left: 0px;
    }

    to {
        margin-left: 300px;
    }
}

/* ========================================================================================================== */

.childBox2 {
    background-color: red;
}

/* 호버 이벤트 시점에서의 애니메이션 효과 발생 */
.parentBox:hover .childBox2 {
    animation-name: move2;
    animation-duration: 5s;
}

/* 
    지정한 duration 시간을 백분율로 쪼개어 해당 구간별 별도의 애니메이션 효과 발생.
*/
@keyframes move2 {
    0% {
        margin-left: 0;
    }

    25% {
        margin-left: 200px;
    }

    50% {
        margin-left: 100px;
    }

    75% {
        margin-left: 200px;
    }

    90% {
        margin-left: 300px;
    }

    100% {
        margin-left: 0;
    }
}

/* ========================================================================================================== */

.childBox3 {
    background-color: yellow;
}

.parentBox:hover .childBox3 {
    animation-name: change_color;
    animation-duration: 5s;
}

@keyframes change_color {
    from {
        background-color: yellow;
    }

    to {
        background-color: antiquewhite;
    }
}

/* ========================================================================================================== */

.childBox4 {
    background-color: darkcyan;
}

.parentBox:hover .childBox4 {
    animation-name: move_AND_change_color;
    animation-duration: 5s;
}

@keyframes move_AND_change_color {
    0% {
        transform: translate(0, 0);
        opacity: 1;
    }

    33% {
        transform: translate(100%, -100%);
        opacity: .7;
    }

    66% {
        transform: translate(200%, -200%);
        opacity: 3;
    }

    100% {
        transform: translate(300%, -300%);
        opacity: 0;
    }
}
```

## 문법 풀이
| 쓴 것 | 뜻 |
|---|---|
| `@keyframes 이름 { }` | 움직임의 각본. 위치는 CSS 어디에 있어도 된다 |
| `from` / `to` | 시작 / 끝 (`0%` / `100%` 와 같음) |
| `0%` `25%` `50%` … | 시간을 백분율로 쪼갠 지점. 간격이 고르지 않아도 된다(`90%`, `33%`, `66%`) |
| `animation-name` | 쓸 각본 이름 |
| `animation-duration` | 한 번 도는 데 걸리는 시간. 없으면 움직이지 않는다 |
| `transform: translate(가로, 세로)` | 자리를 옮긴다. `%` 는 **자기 크기** 기준, 세로 음수는 위로 |
| `opacity` | 투명도 |

## 언제 움직이나
- 요소에 바로 걸면 **페이지를 열 때 한 번**(`.childBox1`).
- `:hover` 규칙에 걸면 **올릴 때마다**(`.parentBox:hover .childBox2`). 마우스를 떼면 그 자리에서 바로 원래대로 돌아간다. 부드럽게 돌아오지 않는 점이 `transition` 과 다르다 (보충 · 수업 자료에 없음).

## transition 과 고르는 기준
- 처음 → 끝 두 상태만 있으면 `transition`, 중간 단계가 있거나 저절로 움직이거나 되풀이하면 `animation`.
  (강사 설명을 묶은 정리다.)

## 틀린 곳 · 이상한 곳
- `opacity: 3` 은 범위(0 ~ 1)를 넘어 1 로 처리된다. `.3` 을 쓰려던 오타로 보인다.
- "균일한 애니메이션" 이라 적혀 있지만 속도 곡선 기본값이 `ease` 라 정확히 같은 속도는 아니다. 같은 속도로 하려면 `linear`.
- `keyframes` 를 "속성"이라 부르지만 정확히는 `@` 로 시작하는 규칙이다.
- `move_AND_change_color` 는 이름과 달리 색이 아니라 투명도를 바꾼다.
