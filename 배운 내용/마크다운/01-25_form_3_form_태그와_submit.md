# 01-25 form (3) form 태그와 submit

## 1. 원본
`2026-12-02 | 3일차/1. HTML 파일/11) form/(3) form 태그와 submit/`
- `index.html` — 살아 있는 폼 하나 + 주석으로 잠근 변형 셋(required, novalidate, post)
- `html/server.html` — 전송하면 열리는 "접속완료" 페이지

## 2. 태그와 속성

`form`: 입력칸을 묶어 서버로 보내는 태그. input, button, select, textarea 로 채운다.

| `form` 속성 | 뜻 | 코드 |
|---|---|---|
| `action` | 보낼 곳 | `./html/server.html` |
| `name` | 폼 이름 | `studentInfo` |
| `method` | `get`(기본): 소량, 주소에 보임 / `post`: 비밀번호 · 개인정보 · 대량 | `get` 은 주석 속 코드, `post` 는 (4)에서 실제 사용 |
| `novalidate` | 폼 전체의 유효성 검사 끄기. 나중에 스크립트로 통일하려 할 때 | 주석 속 코드만 |

| `input` | 뜻 |
|---|---|
| `type="submit"` | 전송 단추. `value` 가 단추 글자 |
| `name` | **서버가 알아보는 이름.** `id` 는 CSS · 자바스크립트용 |
| `required` | 필수 입력. 비우면 전송되지 않고 안내가 뜸 |

## 3. 예시
```html
<form action="./html/server.html" name="studentInfo">
    <div>
        <label for="named">이름 :</label>
        <input type="text" id="named" name="named" minlength="3" maxlength="5">
    </div>

    <div>
        <label for="stNum">학번 :</label>
        <input type="text" id="stNum" name="stNum" placeholder="2자리만 입력 가능" minlength="2" maxlength="2">
    </div>

    <input type="submit" name="transBtn" value="전송">
</form>
```

## 4. 틀린 곳
⚠ 주석은 `post` 가 "전송 데이터가 암호화되어 전송"된다고 한다. **틀렸다.** 주소창에 보이지 않을 뿐 암호화되지 않는다. (보충 · 수업 자료에 없음) 암호화는 `https` 가 한다.

## 5. 코드 버릇
속성 순서: `type` → `id` → `name` → `placeholder` → `minlength` → `maxlength` → `required`. `id` 와 `name` 은 같은 값으로 둔다. 실제 서버가 없으므로 보내기는 흉내만 난다.
