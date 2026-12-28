# 01-18 Link (2) mailto 와 title

## 1. 원본
`2026-12-01 | 2일차/1. HTML 파일/10) Link/(2) mailto 와 title/index.html` — 앞 페이지에 "고객센터" 항목을 더함.

## 2. 새로 나온 것

| 이름 | 뜻 |
|---|---|
| `href="mailto:주소"` | 누르면 컴퓨터에 연결된 메일 프로그램이 열림 |
| `title` (`a`) | 커서를 올리면 보이는 툴팁. `abbr` · `dfn` 의 `title` 과 같음. 주석 제목의 `titile` 은 오타 |

```html
<li>고객센터
    <ul>
        <li>이메일 :
            <a href="mailto:kingfood@food.com" title="스팸성 메일은 차단됩니다.">kingfood@food.com</a>
        </li>
        <li>연락처 : 1588 - 1234</li>
    </ul>
</li>
```
전화번호는 링크 없이 글자로만 적었다(`tel:` 은 수업에 나오지 않는다).
