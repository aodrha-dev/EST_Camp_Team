# 04-10. Grid 8> repeat - auto-fit, auto-fill (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/8> repeat - autofit, autofill/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(4) Grid/8> repeat - autofit, autofill/index.html` — 화면 뼈대

미디어 쿼리 없이 **칸 수가 화면 너비에 따라 저절로 바뀌는** 격자다. 카드 목록에 그대로 쓸 수 있다.

## CSS (주석까지 그대로)
```css
/* ================================================================================= */


/* 
    < auto-fill, auto-fit 공통 특성 >

- 아이템의 크기가 고정된 경우 그리드 컨테이너의 행 또는 열 트랙내에서 최대한 공간을
  채우고 넘치는 아이템은 랩핑(Wrapping)하는 특성.
*/
.container1 {
    grid-template-columns: repeat(auto-fill, 100px);
}

.container2 {
    grid-template-columns: repeat(auto-fit, 100px);
}

/* 
    < auto-fill, auto-fit 특성 차이 >

- 그리드 컨테이너에 대하여 아이템들이 공간을 채우고 남는 공간이 발생하는 경우
  auto-fill 은 그대로 그 크기를 유지하지만, auto-fit 은 남는 공간을 채우는 특성 차이.
*/
.container3 {
    grid-template: repeat(2, 50px) / repeat(auto-fill, minmax(100px, 1fr));
}

.container4 {
    grid-template: repeat(2, 50px) / repeat(auto-fit, minmax(100px, 1fr));
}
```

(위 코드의 앞부분에는 `.box1` ~ `.box10` 배경색과 `.grid { display: grid; }` 가 있다. HTML 은 컨테이너마다 `box1` ~ `box10`.)

## 풀이
| | 뜻 |
|---|---|
| `repeat(auto-fill, 100px)` | 100px 칸을 들어가는 만큼 만들고 넘치면 다음 줄로 |
| `repeat(auto-fit, 100px)` | 크기가 고정이면 `auto-fill` 과 똑같이 보인다 |
| `repeat(auto-fill, minmax(100px, 1fr))` | 아이템이 모자라 자리가 남으면 **빈 칸을 남겨 둔다** |
| `repeat(auto-fit, minmax(100px, 1fr))` | 자리가 남으면 **아이템이 늘어나 채운다** |

아이템 10개로 잰 한 칸 너비 — 차이는 한 줄에 다 들어가고도 남을 때만 보인다.

| 화면 너비 | `auto-fill` | `auto-fit` |
|---|---|---|
| 1280px | 105.3px (오른쪽이 빔) | 126.4px (꽉 참) |
| 1900px | 104.7px | 188.4px |

- 폴더 이름의 `autofit, autofill` 은 줄여 적은 것이다. 코드에는 하이픈을 넣어 `auto-fit`, `auto-fill` 로 쓴다.
- 3 · 4번은 `grid-template: repeat(2, 50px) / ...` 라 행이 두 줄만 50px 이다. 세 번째 줄부터의 높이는 `grid-auto-rows` (04-11)로 정한다.
