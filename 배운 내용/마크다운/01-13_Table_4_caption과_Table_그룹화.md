# 01-13 Table (4) caption 태그와 Table 그룹화

## 1. 원본
`2026-12-01 | 2일차/1. HTML 파일/9) Table/(4) caption 태그와 Table 그룹화/index.html`

## 2. 태그

| 태그 | 뜻 |
|---|---|
| `caption` | 표 제목 · 설명. **반드시 `table` 의 첫 자식** |
| `thead` | 항목(필드) 부분 묶음 |
| `tbody` | 데이터(레코드) 부분 묶음 |
| `tfoot` | 맨 아래(통계) 부분 묶음 |

## 3. 뼈대
```html
<table border="1">
    <caption>테이블 구조</caption>

    <thead>
        <tr>
            <th>구분</th>
            <th scope="col">항목1</th>
            <th scope="col">항목2</th>
            <th scope="col">항목3</th>
        </tr>
    </thead>

    <tbody>
        <tr>
            <th scope="row">a</th>
            <td>1</td>
            <td>2</td>
            <td>3</td>
        </tr>
        <!-- b, c, d 행이 이어짐 -->
    </tbody>

    <tfoot>
        <tr>
            <th scope="row">총계</th>
            <td>22</td>
            <td>26</td>
            <td>30</td>
        </tr>
    </tfoot>
</table>
```
묶으면 검색 효율이 좋아진다. 순서는 caption → thead → tbody → tfoot.
