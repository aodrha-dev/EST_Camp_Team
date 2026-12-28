# 01-22 Link (6) href 에 이미지 경로 직접 지정 · download 속성

## 1. 원본
`2026-12-01 | 2일차/1. HTML 파일/10) Link/(6) a 태그의 href 속성에 문서 경로가 아닌, 이미지 경로를 직접 지정 - downland 속성/index.html` (폴더 이름의 `downland` 는 `download` 오타)

## 2. 새로 나온 것

| 꼴 | 결과 |
|---|---|
| `<a href="이미지 경로">` | 이미지를 브라우저에서 바로 엶 |
| `<a download href="파일 경로">` | 열지 않고 내려받음. 값 없이 이름만 적음 |

```html
<li>
    <a href="./image/tteokbokki.png">떡볶이</a>
</li>
<li>
    <a download href="./image/gimbap.png">김밥</a>
</li>
```

## 3. 주의점
- (보충 · 수업 자료에 없음) `download` 는 같은 사이트의 파일에만 듣는다. 웹 서버로 열어야 확실하다.
- 이 폴더에는 `hamburger/` · `chain_location/` 이 없어 햄버거 · 불고기버거 · 체인점 링크가 끊겨 있다.

## 4. FOOD.COM 의 마지막 모습
메뉴 목록 = 한식 · 중식 · 양식(햄버거 이미지 링크 + 하위 목록) · 분식(이미지 열기 · 내려받기) · 야식 · 고객센터(mailto) · 제휴사이트(바깥 링크) · 체인점(이미지 맵 페이지). 아래에 소개 다섯 묶음.
