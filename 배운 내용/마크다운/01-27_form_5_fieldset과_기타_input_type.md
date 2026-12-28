# 01-27 form (5) fieldset · legend 와 기타 input type

## 1. 원본
`2026-12-02 | 3일차/1. HTML 파일/11) form/(5) fieldset 과 legend 태그 및 기타 input type 속성의 컨트롤/index.html` — 회원 가입 꼴 폼. **프로젝트에서 본뜨기 가장 좋은 폼.**

## 2. 태그

| 태그 | 뜻 |
|---|---|
| `fieldset` | 폼 안에서 입력칸을 묶음 |
| `legend` | 그 묶음의 제목 |

**※ 안 보이게 하고 싶어도 둘 다 반드시 적는다.** 숨기거나 꾸미는 것은 CSS 에서.

## 3. input type

| type | 뜻 | 함께 쓰는 속성 |
|---|---|---|
| `email` | 이메일 꼴 검사. `@` 앞뒤에 글자가 있는지 정도 | `name` `required` |
| `password` | 입력이 점 · 별표로 가려짐 | `name` `required` |
| `radio` | 여럿 중 하나. **`name` 이 같아야** 하나만 골라짐 | `value`(보낼 값) `checked`(처음 선택) |
| `checkbox` | 여러 개 선택. `name` 은 같게 하는 것을 권장. `checked` 여러 개 가능 | `value` |
| `file` | 파일 올리기 | `name` |
| `range` | 대략의 값을 고르는 막대. `min` 기본 0, `max` 기본 100 | `min` `max` `value` |

그 밖의 HTML5 type 은 주석이 MDN 주소만 알려 준다 → 배운 것으로 치지 않는다.

## 4. 뼈대
```html
<form action="#">
    <fieldset>
        <legend>필수입력</legend>

        <div>
            <label>이름
                <input type="text" name="userName" required>
            </label>
        </div>
        <div>
            <label>이메일
                <input type="email" name="userEmail" required>
            </label>
        </div>
        <!-- 아이디 text userID, 비밀번호 password userPSW -->
    </fieldset>
    <hr>

    <fieldset>
        <legend>선택입력</legend>

        <div>
            성별 :
            <label>남
                <input type="radio" name="gender" value="man" checked>
            </label>
            <label>여
                <input type="radio" name="gender" value="woman">
            </label>
        </div>

        <div>
            취미 :
            <label>독서
                <input type="checkbox" name="hobby" value="reading">
            </label>
            <label>게임
                <input type="checkbox" name="hobby" value="game">
            </label>
            <!-- 운동 exercise, 등산 hiking -->
        </div>

        <div>
            <label>사진 첨부 :
                <input type="file" name="uploadPicture">
            </label>
        </div>

        <div>
            <label>화면 밝기
                <input type="range" min="1" max="10" value="8">
            </label>
        </div>
    </fieldset>

    <fieldset>
        <legend>데이터 전송</legend>

        <button>전송</button>
    </fieldset>
</form>
```

## 5. 틀린 곳 · 이상한 점
- 비밀번호 주석의 점(`"?"`)은 깨진 글자다. 원래는 `●` 같은 점일 것이다.
- ⚠ `file` 주석은 "로컬 경로를 표시"라 하지만, (보충 · 수업 자료에 없음) 지금 브라우저는 파일 이름만 보인다.
- `range` 에 `name` 이 없어 값이 전송되지 않는다. 실제로 쓸 때는 `name` 을 붙인다.
