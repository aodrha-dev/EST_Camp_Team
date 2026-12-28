# 04-20. JavaScript — 테마 전환 script.js (11일차)

## 원본
- `2026-12-14 | 11일차/1. CSS 파일/15) CSS 사용자 지정 속성/pub_CSS_Custom-Properties/index.html` — 화면 뼈대
- `2026-12-14 | 11일차/1. CSS 파일/15) CSS 사용자 지정 속성/pub_CSS_Custom-Properties/script.js` — 테마 단추 동작
- `2026-12-14 | 11일차/1. CSS 파일/15) CSS 사용자 지정 속성/pub_CSS_Custom-Properties/styles.css` — 모양과 강사 주석

1 ~ 11일차 폴더의 HTML 127개와 모든 파일을 스크립트로 훑었다. **JS 파일은 이 `script.js` 하나**이고, HTML 에 쓰인 `<script>` 도 이 파일을 부르는 한 줄뿐이다. HTML 안에 직접 쓴 스크립트, `onclick` 같은 `on*` 속성, `javascript:` 링크는 하나도 없다. (16~19일차는 이 묶음의 범위가 아니라 세지 않았다.)

## 부르는 줄
```html
    <script defer src="script.js"></script>
```

## script.js 전문
```javascript
const themeButton = document.querySelector('.theme-toggle'),
	themeIcon = themeButton.querySelector('.theme-toggle__icon'),
	themeLabel = themeButton.querySelector('.theme-toggle__label');

// 요소가 모두 있을 때만 이벤트를 연결해, 일부 요소가 없는 페이지에서도 오류를 방지.
if (themeButton && themeLabel && themeIcon) {
	themeButton.addEventListener('click', () => {

		/*
				< document.documentElement >
	
		- document.documentElement 는 HTML 문서의 최상위 요소인 <html> 요소를 직접 가리킴.
		*/
		const isDark = document.documentElement.dataset.theme === 'dark';

		// 현재 테마가 dark 면 light 로, dark 면 light로 전환.
		document.documentElement.dataset.theme = isDark ? 'light' : 'dark';
		themeLabel.textContent = isDark ? '다크 테마 켜기' : '라이트 테마 켜기';
		themeIcon.textContent = isDark ? '☾' : '☀';
	});
}
```

## 줄 단위 풀이
| 줄 | 하는 일 |
|---|---|
| 1 | 문서에서 클래스 `theme-toggle` 인 첫 요소(단추)를 찾아 `themeButton` 에 담는다. 줄 끝이 쉼표라 `const` 하나로 이어서 선언한다 |
| 2 | 문서 전체가 아니라 **단추 안에서** 아이콘 `span` 을 찾는다 |
| 3 | 단추 안에서 글자 `span` 을 찾고 `;` 으로 선언을 끝낸다 |
| 5 | 주석. 요소가 모두 있을 때만 이벤트를 연결한다는 의도 |
| 6 | 셋이 모두 있으면(`null` 이 아니면) 안으로 들어간다 |
| 7 | 단추를 누르면(`click`) 화살표 함수를 실행하도록 등록한다 |
| 9 ~ 13 | 주석. `document.documentElement` 는 `<html>` 요소 |
| 14 | `<html>` 의 `data-theme` 값이 `'dark'` 인지 견줘 `true` / `false` 를 `isDark` 에 담는다 |
| 16 | 주석 |
| 17 | 지금 다크면 `'light'`, 아니면 `'dark'` 를 `data-theme` 에 넣는다. 이 순간 CSS 의 `:root[data-theme="dark"]` 가 맞거나 풀려 색이 바뀐다 |
| 18 | 단추 글자를 바꾼다. 다크였다면 이제 라이트이므로 "다크 테마 켜기" |
| 19 | 아이콘 글자를 바꾼다 (`☾` ↔ `☀`) |
| 20 ~ 21 | 함수와 `if` 를 닫는다 |

`isDark` 는 바꾸기 **전** 값을 담아 둔 것이라 17 ~ 19줄이 모두 같은 기준으로 움직인다.

크롬에서 눌러 확인: 처음 `light` · "다크 테마 켜기" · ☾ → 누르면 `dark` · "라이트 테마 켜기" · ☀ → 다시 누르면 처음으로.

## 역할 나누기
JS 는 `data-theme` 값과 단추 글자만 바꾼다. 색은 모두 CSS 변수가 맡는다. JS 에서 색을 하나하나 바꾸지 않는 것이 이 예제의 요점이다.

## 나온 JS 문법 · API 전부
| 이름 | 쓰인 모양 | 뜻 | 처음 나온 줄 |
|---|---|---|---|
| `const` | `const themeButton = …` | 다시 담을 수 없는 이름을 만든다 | 1 |
| 쉼표로 이어 선언 | `const a = …, b = …, c = …;` | `const` 하나로 여러 개 선언 | 1 |
| `document` | `document.querySelector(…)` | 지금 문서 | 1 |
| `document.querySelector()` | `document.querySelector('.theme-toggle')` | CSS 선택자로 문서에서 첫 요소를 찾는다. 없으면 `null` | 1 |
| 작은따옴표 문자열 | `'.theme-toggle'`, `'click'`, `'dark'` | 글자 값 | 1 |
| `요소.querySelector()` | `themeButton.querySelector('.theme-toggle__icon')` | 그 요소 안에서만 찾는다 | 2 |
| `//` 주석 | `// 요소가 모두 있을 때만 …` | 한 줄 주석 | 5 |
| `if (조건) { }` | `if (themeButton && themeLabel && themeIcon) {` | 조건이 참일 때만 실행. `else` 는 안 나옴 | 6 |
| `&&` | `themeButton && themeLabel && themeIcon` | 모두 참이면 참. 요소가 있으면 참, `null` 이면 거짓 | 6 |
| `addEventListener()` | `themeButton.addEventListener('click', () => { … })` | 사건이 일어나면 실행할 함수를 등록 | 7 |
| `click` 이벤트 | `'click'` | 누름 | 7 |
| 화살표 함수 | `() => { … }` | 이름 없는 함수. 받는 값 없음 | 7 |
| `/* */` 주석 | `/* < document.documentElement > … */` | 여러 줄 주석 | 9 |
| `document.documentElement` | `document.documentElement.dataset.theme` | `<html>` 요소 | 14 |
| `dataset` 읽기 | `dataset.theme === 'dark'` | `data-theme` 속성 값. `data-` 를 뗀 이름을 쓴다 | 14 |
| `===` | `… === 'dark'` | 값과 종류가 같은지. 결과는 참 / 거짓 | 14 |
| 참 / 거짓 값 담기 | `const isDark = … === …;` | 견준 결과를 이름에 담기. 이름은 `is` 로 시작 | 14 |
| `dataset` 쓰기 | `dataset.theme = …` | `data-theme` 속성 값을 바꾼다 | 17 |
| `=` 대입 | `themeLabel.textContent = …` | 값을 넣는다 | 17 |
| 삼항 연산자 `? :` | `isDark ? 'light' : 'dark'` | 참이면 앞, 거짓이면 뒤 | 17 |
| `textContent` 쓰기 | `themeLabel.textContent = isDark ? '다크 테마 켜기' : '라이트 테마 켜기'` | 요소 안 글자를 바꾼다 | 18 |

문장 끝에는 `;` 을 붙이고, 들여쓰기는 탭이다.

## 이 파일에 나오지 않은 것
아래는 흔히 쓰지만 1 ~ 11일차 코드에 **한 번도 나오지 않는다**. "배운 것만" 기준이면 쓰지 않는다.

`let` · `var` · `function` 키워드 · `for` / `while` · `else` · 배열 · 객체 만들기 · 템플릿 문자열(백틱) · `querySelectorAll` · `getElementById` · `classList` · `innerHTML` · `style` 로 스타일 바꾸기 · `createElement` · `event` 객체와 `preventDefault` · `click` 이외의 이벤트 · `setTimeout` / `setInterval` · `localStorage` · `fetch` · `import` / `export` · `console.log`

그래서 배운 JS 로 할 수 있는 것은 **"요소를 찾아, 눌렀을 때, `data-*` 값과 글자를 바꾸기"** 까지다. 같은 틀로 메뉴 여닫기 정도는 된다: 단추를 누르면 `data-` 값을 바꾸고, 모양은 CSS 속성 선택자가 맡는다.

## 틀린 곳 · 주의
- 5줄 주석과 달리 **단추가 없는 페이지에서는 오류가 난다.** 2줄에서 `themeButton` 이 `null` 인데 `.querySelector` 를 부르기 때문이다. `if` 까지 가지 못한다. 크롬에서 확인한 오류: `Cannot read properties of null (reading 'querySelector')`. 단추가 있는 페이지에만 이 파일을 연결하면 된다.
- 16줄 주석 "dark 면 light 로, dark 면 light로" 는 뒤쪽이 "light 면 dark 로" 의 오타다.
- README 는 "접근성 상태를 전환하는 코드"라고 하지만, 코드에는 `aria-*` 를 바꾸는 부분이 없다.
- 고른 테마를 저장하지 않는다. 새로 고치면 라이트로 돌아간다.
