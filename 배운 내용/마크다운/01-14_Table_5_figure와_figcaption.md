# 01-14 Table (5) figure 와 figcaption 태그

## 1. 원본
`2026-12-01 | 2일차/1. HTML 파일/9) Table/(5) figure 와 figcaption 태그/index.html`

## 2. 태그

| 태그 | 뜻 |
|---|---|
| `figure` | 본문이 참조하지만 다른 곳으로 옮겨도 되는 독립 내용(이미지 · 도표)을 묶음 |
| `figcaption` | 그 제목 · 설명 · 범례. `figure` 의 **첫 번째나 마지막** 자식 |

```html
<figure>
    <figcaption>테이블 구조</figcaption>

    <table border="1">
        <thead> … </thead>
        <tbody> … </tbody>
        <tfoot> … </tfoot>
    </table>
</figure>
```

## 3. 주의점
**`figure` 안에 `table` 하나만 있으면 `caption` 대신 `figcaption` 을 쓰는 것을 권장.** 그래서 이 예제부터 `caption` 이 사라진다. 수업 코드에서 `figure` 는 표에만 쓰였고, 이미지에 쓴 예는 없다(주석에는 이미지도 된다고 나온다).
