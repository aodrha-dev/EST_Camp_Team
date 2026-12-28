# 04-14. Transition (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/13) Transition/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/13) Transition/index.html` — 화면 뼈대

부모 상자에 마우스를 올리면 자식 네 개가 각자 다른 시간과 방법으로 움직인다.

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

/* 
    < transition 형식 >

    transition : property name | duration | delay

==================================================================

    < 속도 곡선 - delay 지정 가능 예약값 >

- ease : 느리게 시작해서 점진적으로 빠르게 진행하다가 천천히 끝나는 애니메이션을 지정 (기본값)
- linear : 처음부터 끝까지 동일한 속도로 애니메이션을 지정.
- ease-in : 느린 시작으로 애니메이션을 지정.
- ease-out : 느린 끝의 애니메이션을 지정.
- ease-in-out : 시작과 끝이 느린 애니메이션을 지정.

*/
.parentBox div {
    width: 100px;
    height: 100px;

    /* 
        시작값을 지정하지 않아도 트랜지션 적용이 되지만,
        안정성을 위해 지정하는 것을 권장.
    */
    margin-left: 0px;
}

.childBox1 {
    background-color: blue;

    /*  호버 아웃시 트랜지션 적용 */
    transition: margin-left 1.5s .3s;
}

.parentBox:hover .childBox1 {
    margin-left: 300px;

    /* 호버시 트랜지션 적용 */
    transition: margin-left .3s 1s;
}

.childBox2 {
    background-color: red;

    /*  호버 아웃시 트랜지션 적용 */
    transition: margin-left 1.8s 1.8s,
        background-color 1.8s 1.8s;
}

.parentBox:hover .childBox2 {
    background-color: aquamarine;
    margin-left: 200px;

    /* 호버시 트랜지션 적용 */
    transition: margin-left .5s .3s,
        background-color .5s .3S;
}

.childBox3 {
    background-color: yellow;

    /*  호버 아웃시 트랜지션 적용 */
    transition: margin-left .3s 1s;
}

.parentBox:hover .childBox3 {
    margin-left: 300px;

    /* 호버시 트랜지션 적용 */
    transition: margin-left 1.5s .3s;
}

.childBox4 {
    background-color: darkcyan;
    /* 
        property name 과 delay 는 생략 가능하며,
        이때에는 각각 all 과 0s 로 자동 지정.
    */
    transition: .3s;
}

.parentBox:hover .childBox4 {

    /* 
        수평, 수직 마진 적용을 순서대로 한다해서 수평 이동후 수직으로 이동하는 것이 아닌, 자연스럽게
        대각선 이동도 가능.
        단, margin 은 요소의 실제 레이아웃 위치를 변경하기 때문에, 현재 상황과같이 parentBox 의 높이가
        결정되지 않은 상태에서 마진이 올라감에 따라 parentBox 의 높이도 변화 발생.
        하지만, transform 은 position: relative 와 유사하게 원래 요소가 차지하던 레이아웃 공간을
        유지하면서 화면상 위치를 이동.
    */
    margin-left: 100px;
    margin-top: -100px;
    /* transform: translate(100%, -100%); */

    /* 호버시 트랜지션 적용 */
    transition: 1.5s;
}
```

## 문법 풀이
`transition: 속성이름 걸리는시간 [속도곡선] 기다리는시간`

| 부분 | 쓴 값 | 생략하면 |
|---|---|---|
| property | `margin-left`, `background-color`, `all` | `all` |
| duration | `.3s` `.5s` `1.5s` `1.8s` `180ms` | 생략 불가(안 적으면 움직임이 없음) |
| 속도 곡선 | `ease` (11일차 styles.css 에서 실제 사용) | `ease` |
| delay | `.3s` `1s` `1.8s` | `0s` |

- 시간이 두 개면 **먼저 나온 것이 duration, 뒤가 delay**.
- 여러 속성은 쉼표로 잇는다: `transition: margin-left .5s .3s, background-color .5s .3s;`
- `transition: .3s;` 처럼 시간만 적으면 모든 속성에 걸린다.

속도 곡선 (주석): `ease` 느리게 시작 → 빠르게 → 천천히 끝(기본값) · `linear` 같은 속도 · `ease-in` 느린 시작 · `ease-out` 느린 끝 · `ease-in-out` 시작과 끝이 느림.

## 핵심: 올릴 때와 뗄 때를 따로
- 원래 규칙의 `transition` = 마우스가 **나갈 때**(되돌아갈 때) 적용.
- `:hover` 규칙의 `transition` = 마우스가 **올라올 때** 적용.
- `.parentBox:hover .childBox1` : 부모에 올렸을 때 그 안의 자식을 바꾼다. 카드 전체에 올리면 안의 그림이 움직이는 효과에 그대로 쓸 수 있다.

## 강사 주의점
- 시작값(`margin-left: 0px`)을 적지 않아도 되지만 **안정성을 위해 적기를 권장**.
- `margin` 으로 움직이면 실제 자리가 바뀌어 부모 높이까지 흔들린다. `transform: translate()` 는 원래 자리를 그대로 두고 화면에서만 움직인다. (이 파일에서는 주석이고, 실제 사용은 04-15 부터.)
- 가로와 세로를 함께 바꾸면 차례로가 아니라 대각선으로 움직인다.

## 틀린 곳 · 이상한 곳
- 주석 "속도 곡선 - **delay** 지정 가능 예약값" 은 `delay` 가 아니라 `timing-function` 의 값이다. 형식 줄(`property name | duration | delay`)에도 속도 곡선 자리가 빠져 있다.
- `.childBox2` 의 `.3S` 는 대문자 S 로 오타지만 단위는 대소문자를 가리지 않아 동작한다. 소문자로 쓴다.
