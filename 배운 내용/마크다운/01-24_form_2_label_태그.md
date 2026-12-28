# 01-24 form (2) label 태그

## 1. 원본
`2026-12-02 | 3일차/1. HTML 파일/11) form/(2) label 태그/index.html`

## 2. 개념
`label` 은 입력칸의 이름표. 이름표를 누르면 연결된 칸으로 커서가 간다.

| 방법 | 꼴 |
|---|---|
| `for` 로 연결 | `label` 의 `for` = `input` 의 `id`. **`for` 에 `#` 을 붙이지 않는다** |
| 감싸기(암시적) | `label` 안에 `input` 을 넣음. `for` · `id` 가 필요 없음 |

```html
<div>
    <label for="named">성명 :</label>
    <input type="text" id="named">
</div>

<div>
    <label>직업 :
        <input type="text">
    </label>
</div>
```

## 3. 주의점
- `label` 하나에 입력칸은 **하나만**.
- `label` 안에 다른 `label` 을 넣을 수 없다.
- ⚠ 주석은 감싸는 꼴에서 `for` 를 "지정 불가"라 한다. (보충 · 수업 자료에 없음) 안쪽 칸의 `id` 와 같으면 문법상 허용된다. 필요가 없을 뿐이다.

## 4. 수업의 버릇
(3)은 `for` 연결, (4)는 두 방법 모두, (5) · (6)은 감싸기를 쓴다.
