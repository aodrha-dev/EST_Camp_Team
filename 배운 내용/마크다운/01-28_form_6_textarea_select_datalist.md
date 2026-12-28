# 01-28 form (6) textarea · select · datalist

## 1. 원본
`2026-12-02 | 3일차/1. HTML 파일/11) form/(6) 기타 입력과 관련된 태그(textarea, select, datalist)/index.html`

## 2. 태그와 속성

| 태그 | 뜻 | 속성 |
|---|---|---|
| `textarea` | 여러 줄 글상자. 끝태그 있음 | `cols`(너비, 글자 수) `rows`(높이, 줄 수) `name` `placeholder` |
| `select` | 고르는 상자(콤보박스) | `multiple`(여러 개 선택) `size`(보일 항목 수). 둘 중 하나를 쓰면 리스트박스 꼴 |
| `option` | 항목 | `value`(보낼 값) `selected`(처음 선택) |
| `optgroup` | 항목 묶음 | `label`(묶음 이름. 보이지만 고를 수 없음) |
| `datalist` | 입력칸에 붙는 추천 목록. **목록에 없는 값도 직접 입력 가능** | `id` |
| `input` 의 `list` | 쓸 `datalist` 의 `id` (`#` 없음) | |

`textarea` 의 크기는 외부 스타일을 쓸 때 CSS `width` · `height` 로 정한다.

## 3. 예시
```html
<textarea name="noticeboard" cols="30" rows="5" placeholder="불편 사항을 적어주세요^^"></textarea>
```
```html
<label>이메일
    <input type="text" name="email_id">@
</label>

<select name="email_domain">
    <option value="직접입력">직접입력</option>
    <option value="daum.net">daum.net</option>
    <option value="naver.com">naver.com</option>
</select>
```
```html
<select name="favorite_game" multiple size="3">
    <option value="전략시뮬레이션">전략시뮬레이션</option>
    <option value="RPG" selected>RPG</option>
    <option value="FPS">FPS</option>
</select>
```
```html
<select name="learning_program">
    <optgroup label="Front-end">
        <option value="HTML">HTML</option>
        <option value="CSS">CSS</option>
    </optgroup>

    <optgroup label="Back-end">
        <option value="ASP">ASP</option>
    </optgroup>
</select>
```
```html
<label>현재 거주지
    <input list="residenceList" name="currentResidence">
</label>

<datalist id="residenceList">
    <option value="수원시">집 주소</option>
    <option value="서울시">집 주소</option>
</datalist>
```
(항목 몇 개는 줄였다.)

## 4. 주의점
- `list` 값과 `datalist` 의 `id` 는 반드시 같아야 한다.
- `datalist` 는 혼자 보이지 않고 다른 입력칸에 기능을 더한다. `type` 을 안 적으면 글자칸이다.
- 한 번 전송한 값이 목록 아래에 더 보이는 것은 브라우저가 기억한 값이다(주석).
- `name` 이 여기서는 밑줄 표기(`email_id`)와 낙타 표기(`currentResidence`)로 섞여 있다. 프로젝트에서는 하나로 맞출 것.
