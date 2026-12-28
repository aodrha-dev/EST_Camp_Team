# 04-02. Flexbox 11> flex, 가상요소 선택자, 포지션 활용 opacity 분리 (10일차)

## 원본
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(3) Flexbox/11> flex, 가상요소 선택자, 포지션 활용 opacity 분리/css/index.css` — 모양과 강사 주석
- `2026-12-11 | 10일차/1. CSS 파일/11) Layout/(3) Flexbox/11> flex, 가상요소 선택자, 포지션 활용 opacity 분리/index.html` — 화면 뼈대

배경 그림만 흐리게 하고 **글자는 또렷하게** 두는 방법이다. 왼쪽 상자는 안 되는 예(글자까지 흐려짐), 오른쪽 상자가 되는 예다. 그림은 `image/bg3.jpg` 하나만 쓴다.

## HTML
```html
    <div class="container">
        <div class="background">
            <span>봄</span>
        </div>

        <div class="flexBox">
            <span>봄</span>
        </div>
    </div>
```

## CSS (주석까지 그대로)
```css
.container {
    display: flex;
    height: 450px;
    gap: 10px;
}

.background,
.flexBox {
    width: 300px;
    font-size: 100px;
    color: darkorange;

}

.background {
    background: url(../image/bg3.jpg) no-repeat 0/100% 100%;
    text-align: center;
    line-height: 450px;
    opacity: .3;
}

/* ============================================================== */

.flexBox {
    display: flex;
    justify-content: center;
    align-items: center;

    position: relative;
}

/* 
    가상요소 선택자에 부모의 크기에 맞추어 배경을 지정하되 absolute 를
    지정함으로써 플렉스 컨테이너 내의 다른 아이템과 다른 문맥흐름을
    가지게 됨으로써 옵셋 설정없이도 플렉스 컨테이너의 최초 시점부터
    자리를 차지하여 별도의 독립적인 배경 설정이 가능.
    
    ※ absolute 를 지정한 요소도 옵셋이 지정되지 않은 상태에서는 일반
       static 아이템과 동일하게 플렉스 속성 설정이 동일하게 적용됨에
       주의.
       단, 옵셋이 지정된 상태에서는 옵셋이 걸린 방향에 대해서는 플렉스
       속성이 적용되지 않음.
*/
.flexBox::after {
    content: "";
    width: 100%;
    height: 100%;
    background: url(../image/bg3.jpg) no-repeat 0/100% 100%;
    opacity: .3;

    position: absolute;

    /* 
        부모요소인 flexBox 컨테이너에 의해 간접적 relative 포지션 속성을
        가지는 span 보다 직접적인 포지션 설정이 우선시 적용되는 백그라운드가
        absolute 로 올라옴으로써 span 요소의 컨텐츠가 가려지므로 백그라운드의
        z 축을 변경하여 내림.
    */
    z-index: -1;
}
```

## 개념 풀이
1. `opacity` 는 요소 **전체**(자식 글자 포함)에 걸린다. `.background` 는 그래서 "봄" 글자도 30% 로 흐려진다.
2. `.flexBox` 는 배경을 직접 갖지 않고 `::after` 가상요소에 배경과 `opacity: .3` 을 준다. 글자는 가상요소 밖에 있으니 또렷하다.
3. `::after` 는 `content: ""` 가 있어야 만들어진다.
4. `position: absolute` 로 흐름에서 빼서 글자와 자리를 다투지 않게 하고, 기준은 `.flexBox` 의 `position: relative`.
5. `width: 100%; height: 100%` 로 부모를 꽉 채운다.
6. `z-index: -1` 로 글자 뒤로 내린다.

## 문법 풀이
| 쓴 것 | 뜻 |
|---|---|
| `background: url(../image/bg3.jpg) no-repeat 0/100% 100%` | 그림 · 반복 안 함 · 위치 `0` `/` 크기 `100% 100%`. 크기는 반드시 위치 뒤 `/` 다음 |
| `line-height: 450px` + `text-align: center` | 상자 높이와 같은 줄 높이로 한 줄 글을 세로 가운데 |
| `display: flex` + `justify-content: center` + `align-items: center` | flex 로 가로 · 세로 가운데 |
| `opacity: .3` | 0(투명) ~ 1(불투명). 앞의 0 은 생략해 씀 |

## 강사 주의점
- `absolute` 요소도 옵셋(`top`, `left` 등)을 주지 않으면 플렉스 정렬 속성의 영향을 그대로 받는다. **옵셋을 준 방향만** 플렉스 정렬이 풀린다.
- 가상요소가 `absolute` 로 위에 올라와 글자를 가리므로 `z-index` 를 내린다.

## 덧붙임
- 주석의 "간접적 relative 포지션 속성을 가지는 span" 은 정확하지 않다. `span` 은 포지션이 없는 보통 요소(`static`)이고, 포지션을 준 요소가 보통 요소보다 위에 그려지기 때문에 가려지는 것이다 (보충 · 수업 자료에 없음).
- (보충 · 수업 자료에 없음) 부모 쪽에 배경색이 있으면 `z-index: -1` 인 배경이 그 뒤로 숨을 수 있다.
- 프로젝트에서 본뜰 것: 히어로 배너(배경 사진 흐리게 + 글자 또렷하게).
