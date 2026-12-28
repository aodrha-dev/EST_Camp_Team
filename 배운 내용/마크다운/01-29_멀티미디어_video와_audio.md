# 01-29 멀티미디어 (1) video · audio 태그

## 1. 원본
`2026-12-02 | 3일차/1. HTML 파일/12) 멀티미디어/(1) video, audio 태그/index.html`, 영상은 `video/` 의 `wave.mp4` · `wave.ogv` · `wave.webM`.

## 2. 태그와 속성

| 태그 | 뜻 |
|---|---|
| `video` | 영상 플레이어. 끝태그 있음 |
| `audio` | 소리 플레이어. 쓰는 법은 `video` 와 같음 (주석의 "audio 태그와 동일"은 video 의 오타) |
| `source` | 형식별 파일 후보. 끝태그 없음. 위에서부터 되는 것 하나만 재생 |

| 속성 | 뜻 |
|---|---|
| `src` | 파일 경로 |
| `controls` | 재생 · 음량 단추 보이기 |
| `muted` | 음소거 |
| `autoplay` | 자동 재생. **대부분 `muted` 가 있어야 동작** |
| `loop` | 되풀이 |
| `poster` | 재생 전 보일 그림. autoplay 면 불러오는 동안만 |
| `preload` | `auto` = 미리 내려받음(빠르지만 데이터 씀) / `none` = 재생할 때 내려받음 |
| `type` (`source`) | 파일 형식 |

## 3. 예시
```html
<video src="./video/wave.mp4" controls muted autoplay>
    해당 브라우저에서는 지원되지 않는 형식의 파일입니다.
</video>
```
```html
<video muted autoplay>
    <source src="./video/wave.ogv" type="video/ogv">
    <source src="./video/wave.webM" type="video/webM">
    <source src="./video/wave.mp4" type="video/mp4">
    <p>
        해당 브라우저에서는 지원되지 않는 형식의 파일입니다.
    </p>
</video>
```
```html
<video src="./video/wave.mp4" controls muted autoplay poster="./image/wave.JPG" preload="auto" loop> … </video>
<audio src="./video/beethoven_remix.mp3" controls muted preload="none"> … </audio>
```
태그 사이의 글은 재생할 수 없을 때 보이는 대체 글이다(`img` 의 `alt` 대신).

```css
video {
    width: 1500px;
}
```
**영상 크기는 너비만 정한다.** 높이는 비율대로 따라오고, 높이까지 정하면 영상과 조작 막대가 따로 놀 수 있다.

## 4. 틀린 곳 · 이상한 점
- ⚠ `type="video/ogv"` 는 틀렸다. (보충 · 수업 자료에 없음) 바른 값은 `video/ogg` 이고, 틀리면 브라우저가 그 줄을 건너뛴다.
- 영상 세 개의 파일 크기가 똑같다(8,081,510 바이트). 확장자만 바꾼 같은 파일로 보인다. 열어 확인하지는 않았다.
- `./image/wave.JPG`(poster)와 `./video/beethoven_remix.mp3` 는 폴더에 없다. 그래서 그 두 가지는 예제에서 동작하지 않는다.
- 주석의 지원 형식 확인 주소 `https://canㅋiuse.com/` 는 `https://caniuse.com/` 의 오타다.
- `audio` 에 `muted` 를 붙이면 소리가 꺼진 채 시작한다.
