# 03-11 포지션을 활용한 배경과 컨텐트의 opacity 분리

## 1. 원본 파일

`2026-12-10 | 9일차/1. CSS 파일/11) Layout/(2) 포지셔닝(Positioning)/7> 포지션을 활용한 배경과 컨텐트에 대한 opacity 분리/index.html` · `css/index.css`

사진만 흐리게 하고 위의 글자("봄")는 또렷하게 두는 방법.

## 2. 문제

```css
.background {
    background: url(../image/bg3.jpg) no-repeat 0/300px 450px;
    width: 300px;
    height: 450px;
    text-align: center;
    line-height: 450px;
    font-size: 100px;
    color: darkorange;

    display: inline-block;
    opacity: .5;
}
```

```html
<div class="background">
    <span>봄</span>
</div>
```

`opacity: .5` 는 **요소 전체**(배경 + 안의 글자)에 걸린다. 자식만 다시 진하게 할 수 없어 글자도 흐려진다.

- `opacity` : 0(안 보임) ~ 1(또렷함). `.5` = `0.5`.
- `no-repeat 0/300px 450px` : 반복 없음 · 위치 0 · 크기 300×450.

## 3. 해결 — 배경과 글자를 형제로 떼어 놓기

```html
<div class="container">
    <div class="background"></div>
    <span class="absolute">봄</span>
</div>
```

```css
/* 주석 코드를 켠 모습 */
.container {
    position: absolute;
}

.absolute {
    font-size: 100px;
    color: darkorange;

    position: absolute;

    left:calc((100% - 100px)/2);
    top:50%;
    transform: translateY(-50%);
}

.container {
    display: inline-block;
    margin-left: 10px;
}
```

- 글자가 `.background` 의 **자식이 아니라 형제**이므로 흐려지지 않는다.
- 가로: 글자 한 자가 100px 이라 `(100% - 100px)/2`.
- 세로: `top: 50%` 로 절반 내린 뒤 `translateY(-50%)` 로 **내 높이의 절반**만큼 올린다. 내 높이를 몰라도 된다.

| 새 속성 | 뜻 |
|---|---|
| `transform: translateY(-50%)` | 세로로 옮기기. % 는 **자기 자신의 높이** 기준. 주석 코드로만 나온다 |

## 4. 강사의 주의점

- `.container` 크기가 배경 크기와 같아야 글자가 배경 한가운데 온다. 블럭 그대로(+ `relative`)면 너비가 화면 전체가 되어 어긋난다. 그래서 내용만큼 줄어드는 `absolute` · `fixed` 를 쓴다.
- absolute · fixed 는 "인라인 블럭처럼 내용만큼의 크기" 일 뿐 진짜 인라인 블럭은 아니다. 놓이는 자리는 원래 블럭 자리에 남으므로, 앞 사진 옆에 나란히 두려고 `display: inline-block` 도 준다.

## 5. 다른 방법과 견주기

- `03-12` 의 `background: rgba(0, 0, 0, 0.5)` : **색만** 반투명하게 하면 글자는 흐려지지 않는다. 배경이 사진이 아니라 색이면 이쪽이 간단하다.
- 10일차 `11> flex, 가상요소 선택자, 포지션 활용 opacity 분리` 에서 다른 방법을 다룬다(묶음 04).
- `(보충 · 수업 자료에 없음)` `.container` 를 `position: relative; display: inline-block;` 으로 하면 흐름에서 자리를 차지하면서 같은 결과가 된다.

## 6. 코드 버릇

- 여기서는 클래스 이름이 역할(`background`, `absolute`)이다. 프로젝트에서는 속성 값 같은 이름(`absolute`)보다 뜻이 있는 이름이 낫다. `(보충 · 수업 자료에 없음)`
