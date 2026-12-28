# 01-12 Table (3) th 태그의 scope

## 1. 원본
`2026-12-01 | 2일차/1. HTML 파일/9) Table/(3) th 태그의 scope/index.html` — 구분 · 항목1~3 과 a~d, 총계 표.

## 2. 속성

| 속성 | 값 | 뜻 |
|---|---|---|
| `scope` (`th`) | `col` | 이 제목이 아래쪽 **열**을 대표 |
| | `row` | 이 제목이 오른쪽 **행**을 대표 |

```html
<tr>
    <th>구분</th>
    <th scope="col">항목1</th>
    <th scope="col">항목2</th>
    <th scope="col">항목3</th>
</tr>

<tr>
    <th scope="row">a</th>
    <td>1</td>
    <td>2</td>
    <td>3</td>
</tr>
```

왼쪽 위 모서리 칸 "구분"에는 `scope` 를 붙이지 않는다.
