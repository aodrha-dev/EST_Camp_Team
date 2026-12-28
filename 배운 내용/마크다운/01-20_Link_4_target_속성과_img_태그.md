# 01-20 Link (4) target 속성과 img 태그

## 1. 원본
`2026-12-01 | 2일차/1. HTML 파일/10) Link/(4) target 속성과 img 태그/index.html`, 사진은 옆의 `image/` 폴더.

## 2. 속성

| `target` 값 | 뜻 | 코드에 나옴 |
|---|---|---|
| `_self` | 지금 창 (기본) | 주석만 |
| `_blank` | 새 창 | ○ |
| `_parent` / `_top` | 위 프레임 / 맨 위 프레임 | 주석만 |

주석은 `_parent` · `_top` 이 frame 관련 태그용이라 "현재는 사용되지 않음"이라고 한다. (보충 · 수업 자료에 없음) `iframe` 안에서는 지금도 동작한다.

| `img` 속성 | 뜻 |
|---|---|
| `src` | 이미지 경로나 주소 |
| `alt` | 이미지를 못 불러올 때 대신 보일 글 |

`img` 는 끝태그가 없다.

## 3. 예시 — 이미지에 링크 걸기
```html
<a href="./hamburger/hamburger.html" target="_blank"><img src="./image/hamburger_img.JPG"
        alt="햄버거 이미지"></a>
```
링크는 글자뿐 아니라 이미지 · 문서 · 동영상에도 걸 수 있다.

## 4. 이상한 점
이 폴더에는 `hamburger/` 폴더가 없어 햄버거 링크 두 개가 끊겨 있다. (3)의 폴더를 함께 두어야 동작한다. (5) · (6)도 같다.
