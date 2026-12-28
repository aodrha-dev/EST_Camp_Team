# 01-23 form (1) input 태그

## 1. 원본
`2026-12-02 | 3일차/1. HTML 파일/11) form/(1) input 태그/index.html` — 글자 입력칸 일곱 개.

## 2. 태그와 속성
`input`: 입력칸. 끝태그 없음. `type` 에 따라 쓸 수 있는 속성이 다르다. 주석이 든 type: text, password, email, radio, checkbox, button, submit(원문 `sumit` 오타), reset, hidden, file.

`type="text"` 의 속성:

| 속성 | 뜻 | 주의 |
|---|---|---|
| `size` | 보이는 칸 폭 | CSS 로 정하는 것을 권장 |
| `minlength` | 최소 글자 수 | `form` 안에서 전송해야 검사됨 |
| `maxlength` | 최대 글자 수 | 입력할 때 바로 막힘. 한글은 한 글자 더 들어갈 수 있음 |
| `value` | 처음에 들어 있는 글 | 입력해도 저절로 지워지지 않음 |
| `placeholder` | 흐린 안내 글 | 입력하면 사라짐 |
| `readonly` | 읽기 전용 | 값 없이 이름만 적음 |

## 3. 예시
```html
<div>입력 텍스트2 :
    <input type="text" size="3">
</div>

<div>입력 텍스트4 :
    <input type="text" maxlength="5">
</div>

<div>입력 텍스트6 :
    <input type="text" placeholder="텍스트를 입력하세요^^ 저는 자동으로 지워진답니다~" size="50">
</div>

<div>입력 텍스트7 :
    <input type="text" value="읽기 전용 텍스트입니다~" readonly size="50">
</div>
```

## 4. 규칙
- **속성 이름과 값이 같은 속성(`readonly` 등)은 이름만 적는다.** 뒤에 나오는 `required` `checked` `selected` `multiple` `controls` `muted` `autoplay` `loop` `download` 도 모두 이름만 적었다.
- 주석은 `value` 를 "hint 텍스트"라고 하지만 실제로는 **입력된 값**이라 그대로 전송된다. 안내 글은 `placeholder` 로.
