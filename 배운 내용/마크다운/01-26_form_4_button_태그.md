# 01-26 form (4) button 태그

## 1. 원본
`2026-12-02 | 3일차/1. HTML 파일/11) form/(4) button 태그/index.html`, 아이콘은 `image/submit_btn.png` · `image/cancel_btn.png`.

## 2. 단추 만드는 방법

| 방법 | 특징 |
|---|---|
| `<input type="submit" value="전송">` | 글자 단추 |
| `<input type="image" src="…" alt="…">` | 그림 단추. 하는 일은 submit 과 같음 |
| `<button>…</button>` | 끝태그가 있어 **안에 이미지 등을 넣을 수 있음**. `type` 을 안 적으면 submit |
| `<button type="reset">` | 입력을 처음으로 되돌림 |

`button` 의 `type` 으로 주석은 submit, button, menu, reset 을 든다. 코드에 쓰인 것은 `reset` 뿐이다. ⚠ (보충 · 수업 자료에 없음) `menu` 는 지금 표준에 없다.

## 3. 예시
```html
<style>
    .btn_img_size {
        width: 30px;
        height: 30px;
    }

    button {
        border: none;
        background: none;
    }
</style>
```
```html
<form action="./html/server.html" method="post" name="parents">
    <div>
        <label>아빠 :
            <input type="text" name="father" placeholder="아빠이름" minlength="3" maxlength="5" required>
        </label>
    </div>

    <button>
        <img class="btn_img_size" src="./image/submit_btn.png" alt="전송 버튼">
    </button>

    <button type="reset">
        <img class="btn_img_size" src="./image/cancel_btn.png" alt="초기화 버튼">
    </button>
</form>
```
앞쪽 폼(`studentInfo`)은 `<input type="image" class="btn_img_size" src="./image/submit_btn.png" alt="전송 버튼">` 을 쓴다.

## 4. 주의점
- 이미지를 넣은 `button` 에는 기본 테두리 · 배경이 남는다 → CSS 로 `border: none; background: none;`.
- 크기는 `button` 이 아니라 **안의 `img`** 를 조정한다.
- 너비 · 높이는 HTML 속성이 아니라 CSS 로 정한다.
- 아이콘은 `https://www.iconfinder.com/` 에서 구한다(유료 · 무료).
- 이 폴더에는 `html/server.html` 이 없어 전송하면 파일을 찾지 못한다.
