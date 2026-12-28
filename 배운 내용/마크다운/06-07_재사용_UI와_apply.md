# 06-07. 재사용 UI 와 `@apply`

## 1. 원본 파일

- `…/02_TailwindCSS/examples/07_reusable_ui.html` — `btn` · `btn-quiet` · `panel` 을 `@apply` 로 만들고, 유틸리티만 쓴 카드와 견준다.

## 2. 개념

`02_TailwindCSS/examples/07_reusable_ui.html` 12~28줄

```text
            < 반복되는 클래스 묶음 >

- 한두 번 쓰는 유릴리티 클래스 조합은 HTML class 에 그대로 설정.
- 단, 동일 클래스들의 조합이 여러 요소에서 반복된다면, 해당 클래스 조합을 @apply 뒤에 나열하고
  특정 임의 선택자(일반적으로 클래스를 지정)로 묶어, 스타일 그룹을 적용할 HTML 요소에 해당 선택자를 적용.

- hover:bg-blue-700 처럼 variant 가 붙은 유틸리티는 @apply 에 그대로 쓸 수 있으나(예제에서 사용함),
  sm: md: 같은 반응형 variant 는 @apply 에 적용 불가.
  따라서 반응형이 필요하면 CSS(input.css)에서 @media 를 정의하고 그 안에 동일하게 @apply 를 묶는 선택자를
  작성하고, HTML 요소에 해당 선택자를 적용.
  ( 일반적으로 @apply 로 묶는 건, 반복되는 비반응형 조합에 주로 쓰는 게 실용적 )

- 페이지의 대부분을 @apply 클래스로 옮기면 스타일이 다시 CSS 파일 안으로 설정하는 꼴이 되어
  Tailwind 의 핵심 철학인 "스타일이 HTML 마크업 안에 보인다" 라는 원칙에 어긋나게 되고, 이는
  HTML 만 봐서는 알 수 없고, 스타일 정의를 찾아 CSS 파일까지 이동해야 확인이 가능해 유지보수성이
  떨어지게 되는 단점을 초래.
  따라서 반복되는 버튼, 카드 표면처럼 재사용성이 높은 조각(컴포넌트 단위)에만 사용하는 것을 권장.
```

> **자료의 틀린 곳** — "`sm:` `md:` 같은 반응형 variant 는 `@apply` 에 적용 불가"는 사실과 다르다. Tailwind 4 로 `@apply md:p-4 sm:hover:p-2;` 를 만들어 보니 `@media` 가 붙은 CSS 가 제대로 나온다. 다만 수업 코드는 모두 반응형 클래스를 **HTML 에** 적고 `@apply` 에는 넣지 않으므로, 배운 대로 하려면 그렇게 쓴다.

## 3. 문법

`<style type="text/tailwindcss">` 안에서 선택자를 만들고 `@apply` 뒤에 유틸리티를 나열한 뒤 `;` 로 닫는다.

`02_TailwindCSS/examples/07_reusable_ui.html` 32~61줄

```css
<style type="text/tailwindcss">
    .btn {
        @apply inline-flex items-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700;
    }

    .btn-quiet {
        @apply
            inline-flex
            items-center
            rounded-full
            border
            border-slate-300
            bg-white
            px-4
            py-2
            text-sm
            font-semibold
            text-slate-900
            hover:bg-slate-200;
    }

    .panel {
        @apply
            rounded-2xl
            border
            border-slate-200
            bg-white
            p-5;
    }
</style>
```

- 한 줄로 써도, 한 줄에 하나씩 써도 된다.
- `hover:bg-blue-700` 같은 상태 접두사도 넣을 수 있다.

## 4. 쓰기

`02_TailwindCSS/examples/07_reusable_ui.html` 72~95줄

```html
<div class="flex flex-wrap gap-3">
    <a class="btn" href="#cards">주요 동작</a>
    <a class="btn-quiet" href="#cards">보조 동작</a>
</div>

<section id="cards" class="grid gap-4 sm:grid-cols-2">
    <article class="panel">
        <h2 class="font-semibold">이름 있는 패널</h2>
        <p class="mt-2 text-sm text-slate-600">class="panel" 한 단어가 테두리, 배경, 여백, 모서리를 포함한다.</p>
    </article>
    <!--
        < 유틸리티로 같은 표면 다시 쓰기 >

        - rounded-2xl border border-slate-200 bg-white p-5 는 panel 과 같은 조합.
        - 따라서 이 둘이 항상 같은 디자인이어야 한다면, panel 을 쓰는 편이 변경 시 한 곳만 고치면
          되므로 유지보수면에서 유리.
        - 반대로 서로 달라질 수 있는 독립적인 표면이라면, 유틸리티를 직접 적어 HTML 에서 스타일이
          드러나게 두는 편이 편리.
    -->
    <article class="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 class="font-semibold">유틸리티만 사용한 패널</h2>
        <p class="mt-2 text-sm text-slate-600">클래스 목록에서 여백과 색을 바로 읽고 바꿀 수 있다.</p>
    </article>
</section>
```

| 클래스 | 역할 |
|---|---|
| `btn` | 채운 파란 알약 버튼 (주요 동작) |
| `btn-quiet` | 흰 바탕에 테두리 버튼 (보조 동작) |
| `panel` | 둥근 흰 상자 |

## 5. 묶을까, 그대로 둘까

`02_TailwindCSS/examples/07_reusable_ui.html` 83~89줄

```text
< 유틸리티로 같은 표면 다시 쓰기 >

- rounded-2xl border border-slate-200 bg-white p-5 는 panel 과 같은 조합.
- 따라서 이 둘이 항상 같은 디자인이어야 한다면, panel 을 쓰는 편이 변경 시 한 곳만 고치면
  되므로 유지보수면에서 유리.
- 반대로 서로 달라질 수 있는 독립적인 표면이라면, 유틸리티를 직접 적어 HTML 에서 스타일이
  드러나게 두는 편이 편리.
```

| 상황 | 방법 |
|---|---|
| 한두 번만 쓴다 | HTML 에 그대로 |
| 여러 곳에서 늘 같은 모양이어야 한다 (버튼, 카드 표면) | `@apply` |
| 서로 달라질 수 있다 | HTML 에 그대로 |

페이지 대부분을 `@apply` 로 옮기는 것은 권하지 않는다.
