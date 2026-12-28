# 01-11 Table (2) Table Header 태그

## 1. 원본
`2026-12-01 | 2일차/1. HTML 파일/9) Table/(2) Table Header 태그/index.html` — 앞 표에서 항목 이름과 학번을 `th` 로 바꿈.

## 2. 태그
`th` (Table Header): 값이 아니라 **항목 이름** 칸. 기본으로 굵게 + 가운데 정렬. `td` 와 나누어 쓰면 검색 효율이 좋아진다.

```html
<table border="1">
    <tr>
        <th>학번</th>
        <th>성명</th>
    </tr>

    <tr>
        <th>1</th>
        <td>홍길동</td>
    </tr>
</table>
```

## 3. 주의점
`tr` 바로 아래에는 `th` · `td` 만 올 수 있다. `th` · `td` 안에는 다른 태그가 와도 된다.
