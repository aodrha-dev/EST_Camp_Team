# 04-01. Flexbox 10> 다중 주축에 대한 비율 적용 (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(3) Flexbox/10> 다중 주축에 대한 비율 적용/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(3) Flexbox/10> 다중 주축에 대한 비율 적용/index.html` — 화면 뼈대

`flex-wrap: wrap` 으로 줄이 여러 개 생겼을 때 `flex` 비율로 크기를 나누려 하면 왜 안 되는지, 대신 무엇을 쓰는지 보여 준다.

## 개념
- `flex-wrap: wrap` 을 주면 아이템이 넘칠 때 다음 줄로 내려가고, **줄마다 주축이 하나씩** 생긴다(다중 주축).
- 강사 주석: 다중 주축이 생겨도 `flex` 비율은 **주축 하나하나 안에서 따로** 적용된다. 줄과 줄 사이 비율은 되지 않아 "의미없는 비율 적용이 될 수 있음에 주의".
- 해결: 아이템 크기를 `flex-basis` 에 **퍼센트로 직접** 적는다.

## HTML
```html
    <h2>1. flex-wrap 에 대한 flex 적용</h2>
    <div class="flex container1">
        <div class="item1">item1</div>
        <div class="item2">item2</div>
        <div class="item3">item3</div>
    </div>
    <hr>

    <h2>2. flex-wrap 에 대한 퍼센티지 적용</h2>
```

## CSS (주석까지 그대로)
```css
.flex {
    width: 500px;
    height: 200px;
    border: 1px solid;

    display: flex;
    flex-wrap: wrap;
}

/* ======================================================================== */
/* 1. flex-wrap 에 대한 flex 적용*/

/* 
    wrap 설정으로 인한 다중 주축이 생성되어도 다중 주축에 대한 flex 비율은
    적용되지 않아 다중 주축 개별 비율이 적용됨으로써 의미없는 비율 적용이
    될 수 있음에 주의.
*/

.container1 div {
    flex-basis: 100%;
}

.container1 .item1 {
    flex-shrink: 2;
    flex-grow: 2;
    flex:2 100%;
}

.container1 .item2,
.container1 .item3 {
    flex-shrink: 1;
    flex-grow: 1;
    flex:1 100%;
}

/* ======================================================================== */
/* 2. flex-wrap 에 대한 퍼센티지 적용 */

/* 
    wrap 설정으로 인한 다중 주축에 대한 비율은 아래와 같이 개별 주축에 대한
    컨텐트의 크기를 직접 퍼센티지로 설정함으로써 적용 가능.
*/
.container2 .item1 {
    flex-basis: 100%;
}

.container2 .item2,
.container2 .item3 {
    flex-basis: 50%;
}
```

## 문법 풀이
| 쓴 것 | 뜻 |
|---|---|
| `flex-wrap: wrap` | 넘치면 줄을 바꾼다 |
| `flex-basis: 100%` | 주축 방향 기본 크기를 컨테이너의 100% 로 → 한 줄을 혼자 차지 |
| `flex-basis: 50%` | 한 줄에 두 개 |
| `flex-grow` / `flex-shrink` | 남는 공간을 나눠 갖는 비율 / 모자랄 때 줄어드는 비율 |
| `flex: 2 100%` | 단축 속성. 값 두 개(숫자 + 크기)면 `flex-grow: 2`, `flex-basis: 100%` |

## 실제로 보이는 결과 (크롬에서 재 봄, 컨테이너 500 × 200)
| | item1 | item2 | item3 |
|---|---|---|---|
| container1 (`flex` 비율) | 500px 한 줄 | 500px 한 줄 | 500px 한 줄 |
| container2 (퍼센트) | 500px 한 줄 | 250px | 250px (item2 와 같은 줄) |

container1 은 2 : 1 : 1 을 적었지만 세 개가 모두 한 줄씩 차지해 비율이 보이지 않는다. 이것이 강사가 말한 "의미없는 비율"이다.

## 주의 · 버릇
- (보충 · 수업 자료에 없음) `flex: 2 100%` 는 적지 않은 `flex-shrink` 를 1 로 되돌린다. 그래서 바로 위 줄의 `flex-shrink: 2` 는 실제로는 쓰이지 않는다. 풀어 쓰기와 단축 쓰기를 둘 다 보여 주려고 남긴 코드다.
- 프로젝트에서 본뜰 것: "위에 큰 칸 하나, 아래 반반" 배치 = `flex-wrap: wrap` + `flex-basis: 100%` / `50%`.
- `gap` 을 함께 쓰면 50% + 50% + gap 이 100% 를 넘어 줄이 더 바뀐다 (보충 · 수업 자료에 없음).
