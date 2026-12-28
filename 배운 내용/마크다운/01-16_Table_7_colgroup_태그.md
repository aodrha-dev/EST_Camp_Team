# 01-16 Table (7) colgroup 태그

## 1. 원본
`2026-12-01 | 2일차/1. HTML 파일/9) Table/(7) colgroup 태그/index.html` — 열 너비를 따로 정하는 예. 수업에서 처음으로 `<style>` 과 `class` 가 나온다. (이 파일에는 설명 주석이 거의 없어 아래 뜻은 코드가 하는 일로 적었다.)

## 2. 태그와 속성

| 이름 | 뜻 |
|---|---|
| `colgroup` | 열 묶음. 예제에서는 `thead` 앞에 둠 |
| `col` | 열 하나. 끝태그 없음. 왼쪽부터 차례로 대응 |
| `class` (`col`) | CSS 가 고를 이름 |
| `span` (`col`) | 여러 열을 한 번에. **주석 속 코드에만** 나옴 |
| `style` 태그 | `head` 안에 CSS 를 적는 내부 스타일 시트. "확인하려고 임시로 적용" |

## 3. 예시
```html
<style>
    .attr1 {
        width: 100px;
    }

    .attr2 {
        width: 50px;
    }

    .attr3 {
        width: 80px;
    }
</style>
```
```html
<table border="1">
    <colgroup>
        <col class="attr1">
        <col class="attr2">
        <col class="attr2">
        <col class="attr3">
    </colgroup>
    <thead> … </thead>
```
주석으로 남긴 같은 뜻의 짧은 꼴:
```html
<col class="attr1">
<col class="attr2" span="2">
<col class="attr3">
```
(보충 · 수업 자료에 없음) `figure` 안이 아니라 `caption` 이 있는 표라면 `colgroup` 은 `caption` 다음, `thead` 앞에 와야 한다.
