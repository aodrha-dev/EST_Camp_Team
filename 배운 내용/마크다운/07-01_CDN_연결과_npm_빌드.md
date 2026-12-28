# 07-01. Bootstrap CDN 연결과 npm · Vite 빌드

## 1. 원본 파일

- `2026-12-21 | 16~19일차/03_Bootstrap/README.md` — 묶음 소개와 학습 순서
- `…/03_Bootstrap/examples/01_cdn_setup.html` — CDN 으로 CSS · JS 연결, npm + Vite 로 바꾸는 순서(주석)
- `2026-12-21 | 16~19일차/main.js` — 이 파일이 `/main.js` 로 부르는 파일. 주석 5) 단계의 `import` 두 줄이 그대로 들어 있다. (맡은 폴더 밖이라 참고로만 확인)

## 2. 개념

- Bootstrap 은 **컴포넌트 클래스와 12열 그리드**로 반응형 페이지를 구성하는 CSS 프레임워크다.
- 수업 버전은 **Bootstrap 5.3.8**. CDN 이라 설치 없이 열린다.
- **CSS 만으로 되는 것**: 그리드, 유틸리티, 버튼, 카드, 알림, 폼 모양. **JS 가 있어야 되는 것**: 좁은 화면 메뉴(collapse), 드롭다운, 모달, 캐러셀 → `bootstrap.bundle.min.js` 를 함께 넣는다.

## 3. CDN 연결 (그대로 복사해서 쓰는 두 조각)

`<head>` 안:

`03_Bootstrap/examples/01_cdn_setup.html` 9~11줄

```html
<!-- Bootstrap CSS 스타일시트를 불러와 class="btn btn-primary" 같은 클래스에 스타일을 적용 -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet"
  integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
```

`</body>` 바로 앞:

`03_Bootstrap/examples/01_cdn_setup.html` 23~30줄

```html
<!--
      Bootstrap JS 번들(bundle)을 불러와 Modal, Dropdown, Carousel 같은 UI 의 "동작"을 담당.
      문서가 다 그려진 뒤 실행되도록 body 끝에 배치.
      단, 당 예시의 경우 별도의 JS 동작이 없어 생략해도 무방.
  -->
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
  integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI"
  crossorigin="anonymous"></script>
```

| 속성 | 뜻 |
|---|---|
| `rel="stylesheet"` | 이 파일이 스타일시트임 |
| `integrity="sha384-…"` | 받은 파일이 바뀌지 않았는지 확인하는 지문. 버전을 바꾸면 이 값도 바꿔야 한다 (보충 · 수업 자료에 없음) |
| `crossorigin="anonymous"` | 다른 주소의 파일을 로그인 정보 없이 받는다 (보충 · 수업 자료에 없음) |

`03_Bootstrap/examples/01_cdn_setup.html` 32줄

```html
<!-- <script type="module" src="/main.js"></script> -->
```

> 이 줄은 npm + Vite 실습용이고 지금은 주석으로 꺼져 있다. 켤 때는 CDN 두 줄을 지운다(주석 4). **CDN 만 쓸 때는 이 줄을 넣지 않는다.**

자동완성은 VS Code 확장 **Bootstrap IntelliSense** 로 한다 (14줄 주석).

## 4. 첫 페이지

`03_Bootstrap/examples/01_cdn_setup.html` 16~22줄

```html
<body class="bg-body-tertiary">
  <main class="container py-5">
    <p class="text-primary fw-semibold small text-uppercase">학습 순서 01</p>
    <h1 class="h2">Bootstrap CDN 연결</h1>
    <p class="lead">이 제목과 단락의 글자 크기, 여백, 버튼 모양은 Bootstrap CSS 가 제공한다.</p>
    <a class="btn btn-primary" href="02_container_grid.html">다음 예제</a>
  </main>
```

- `body` 에 `bg-body-tertiary`(옅은 회색), `main` 에 `container py-5` — Bootstrap 예제 대부분의 틀이다.
- 머리 묶음: `text-primary fw-semibold small text-uppercase` 안내 글 → `h2` 크기의 `h1` → `lead` 설명.
- **`<h1 class="h2">`** : 태그는 문서 구조(h1), 클래스는 보이는 크기(h2). 수업에서 계속 쓰는 버릇이다.

## 5. npm + Vite 로 바꾸기 (주석 전문)

`03_Bootstrap/examples/01_cdn_setup.html` 37~121줄

```text
            < 실습 : CDN 대신 npm + 빌드로 Bootstrap 연결하기 >

[ CDN 방식 (현재 이 파일) ]
- HTML 에 <link>/<script> 태그로 jsDelivr URL 을 직접 적용함으로써, 브라우저가 페이지를 열 때마다
  외부 CDN 에서 파일을 내려받음.
- 장점 : 설치/빌드 없이 브라우저로 바로 확인 가능 (학습용).
- 단점 : CDN 장애 시 페이지가 깨짐, 버전 고정이 필요, 회사 폐쇄망에서는 접근 불가, Sass 커스터마이징 불가.
[ npm + 빌드 방식 (실무 표준) ]

[ 사전 개념 : npm 과 Vite 가 하는 일 ]
- npm(Node Package Manager) : JS 라이브러리를 내려받아 node_modules/ 폴더에 설치하고, package.json 에 버전을
  기록하는 패키지 매니저. ( node_modules 에 수천 개의 라이브러리와 그 의존성들이 들어가 있음 )
  ※ package.json : 프로젝트를 실행/개발하는 데 필요한 모든 것의 목록과 규칙을 담은 파일이며,
    의존성과 Node 버전과 같은 환경설정만이 아니라, 스크립트 정의, 프로젝트의 전체 구성 정보를 담는 진입점 역할.
- Vite : 프론트엔드 개발 서버 + 빌드 도구.
  * 개발 서버 : `vite` 실행 시 로컬 서버(http://localhost:5173)가 뜨고,
    파일을 수정하면 브라우저에 즉시 반영.
  * 번들링 : `import` 로 연결된 JS/CSS/이미지 등 모든 의존성을 분석해 하나의 웹페이지로 묶어줌.
  * 최적화 : 트리쉐이킹(쓰지 않는 코드 제거), JS 난독화, CSS minify,
    파일명 해시 등을 수행해 배포용 용량을 최소화.
  * 사용 흐름 : `npm run dev`(개발) -> `npm run build`(배포용 빌드, dist/ 폴더 생성)
    -> `npm run preview`(빌드 결과 미리보기).

1) 터미널에서 프로젝트 폴더를 만들고 npm 을 초기화.
     mkdir bootstrap-npm && cd bootstrap-npm
       └ 새 폴더 생성 후 그 안으로 이동 (&& 는 앞 명령 성공 시에만 실행)
     npm init -y
       └ 프로젝트 루트에 package.json 생성. -y(yes) 옵션은 모든 질문에 기본값으로 동의해서 대화형 입력 없이 즉시 생성.
         해당 package.json 에는 프로젝트의 기본 메타데이터가 생성.
       └ 반드시 프로젝트 루트에서 실행.
       └ 단순히 설치만 하고 싶다면 npm init 없이 npm install ~ 처럼 바로 설치 해도 package.json 이 생성되지만,
         이때에는 프로젝트의 기본 메타데이터(이름, 버전, 라이선스 등)는 생성되지 않음.
         따라서 실무에서는 npm init -y 로 package.json 을 먼저 생성 후 설치하는 것이 관례이지만, 프로젝트의 기본
         메타데이터가 없다해서 깃 협업에 문제가 발생하지는 않음.

         ※ pm init -y 를 package.json 이 이미 있는 상태에서 실행하면, npm 이 기존 파일을 일정한 규칙에 따라 덮어
            쓰는 부분이 발생될 수 있어 기존 데이터가 유실될 위험성이 있으므로, 플래그 없이 npm init 만 실행하면,
            기존 값을 보여주며 확인 후 덮어쓰기가 가능.
2) Bootstrap 과 Vite 설치.
     npm install bootstrap
       └<1> package.json 의 "dependencies" 에 Bootstrap 버전 정보가 추가.
        <2> package.json 이 존재하는 위치에 package-lock.json  생성.
            ( package-lock.json : 의존성 트리의 정확한 버전을 기록하여 모든 개발자가 동일한 의존성을 사용하도록 보장 )
        <3> package.json 이 존재하는 위치에 node_modules 폴더를 생성하고, Bootstrap 패키지가 설치.
        <4> node_modules 폴더 내부에 .package-lock.json 생성. - npm 이 내부적으로 만드는 숨김 파일.

     npm install -D vite
       └ -D(--save-dev) 옵션은 "개발할 때만 쓰는 도구"라는 뜻으로, package.json 의 "devDependencies"에 등록.
          Vite 는 최종 웹페이지에 배포되는 코드가 아니라 개발/빌드용 도구이므로 devDependencies 에 넣는 것이 관례.
          "dependencies" 는 실제 서비스(프로덕션)에서 실행에 필요한 패키지, "devDependencies" 는 개발/빌드 시에만
          쓰는 도구로 구분되는데, Vite 는 개발용 도구이므로 devDependencies 에 둠으로써, 프로덕션 설치 시 자동으로
          제외되어 불필요한 패키지 다운로드를 막을 수 있음.
          ※ 옵션을 빼면 dependencies 에 들어가지만 동작은 동일. 차이는 분류 위치와 프로덕션 설치 여부.
             옵션 -d 는 디버그 로깅 옵션이므로 대소문자 구분에 주의.
         ( 두 명령은 `npm install bootstrap && npm install -D vite` 처럼 한 줄로 합쳐도 가능. )
3) package.json 의 "scripts" 에 "dev": "vite" 를 추가.
     └ "dev" 라는 스크립트 이름으로 vite 명령을 실행하도록 등록.
       "npm run dev" 를 입력하면 내부적으로 `vite` 가 실행. 스크립트 이름은 자유지만 dev / build / start 가 표준적.
4) 진입 파일 index.html 을 만들고, 위의 CDN link/script 두 줄을 삭제.( CDN 태그를 남기면 npm 버전과 중복 로드되어 충돌 가능성. )
     Vite 는 index.html 을 기본 진입점으로 인식.
     index.html body 하단에 <script type="module" src="main.js"> 로 JS 연결.
     Vite 는 package.json 이 있는 폴더를 프로젝트 루트로 보고, 그 안의 파일들을 서빙.
     index.html 이 루트에 있으면 / 로 바로 접속되고, 하위 폴더에 있으면 해당 경로를 붙여서 접속.
5) main.js 를 만들어 CSS 와 JS 를 import. ( 우선 index.html 과 같은 루트에 배치 )
     import 'bootstrap/dist/css/bootstrap.min.css';      // CSS 파일도 JS 처럼 import 하면 HTML 에 <link> 없이 적용.
     import 'bootstrap/dist/js/bootstrap.bundle.min.js'; // Bootstrap JS 번들(bundle)을 불러와 Modal, Dropdown, Carousel 같은 UI 의 "동작"을 담당.
     └ import 문으로 연결된 파일들을 Vite 가 따라가서 번들로 구성하여 서버에서 제공.
6) `npm run dev` 실행
  -> package.json 의 "dev" 스크립트가 vite 를 실행하고, Vite 개발 서버가 http://localhost:5173 에서 페이지를 서빙.
  -> 브라우저에서 http://localhost:5173 접속.
  -> Vite 가 node_modules 의 Bootstrap 을 번들로 합쳐 자기 서버에서 서빙.
  -> 파일을 수정하고 저장하면 브라우저가 자동으로 새로고침.
  -> index.html 이 아닌, 현재 파일(01_cdn_setup.html)으로도 서빙 가능.
     브라우저 주소창에 http://localhost:5173/03_Bootstrap/examples/01_cdn_setup.html 과 같이 루트 뒤에 경로를 붙여서 접속 가능.
  -> 개발이 끝나면, package.json 의 "scripts" 에 "build": "vite build" 와 "preview": "vite preview" 를 추가하고,
     `npm run build` 명령으로 dist/ 폴더에 최적화된 정적 파일을 만들고, 그 결과물을 배포.
     `npm run preview` 명령으로 빌드된 파일을 로컬에서 미리 확인 가능.
[ 빌드 방식의 효과 ]
- 버전이 package.json / package-lock.json 에 고정.
- CDN 없이도(오프라인/폐쇄망) 동작.
- 번들러가 트리쉐이킹(Tree Shaking)/난독화/압축(minify)을 수행해 용량을 줄임.
- Sass 소스를 import 해서 테마 색상 등을 커스터마이징 가능.
[ 선택 기준 요약 ]
- 학습 예제/간단한 소개 페이지  -> CDN (설치 없이 바로 확인)
- 실제 프로젝트/사내 시스템     -> npm + 빌드 (버전 관리·안정성·커스터마이징)
```

> 주석의 `pm init -y` 는 `npm init -y` 의 오타다.

설정 파일과 실제로 돌려 본 결과는 [07-10](07-10_Vite_빌드와_설정.md)에 있다.

명령만 모으면:

```text
mkdir bootstrap-npm && cd bootstrap-npm
npm init -y
npm install bootstrap
npm install -D vite
npm run dev        (package.json "scripts" 에 "dev": "vite")
npm run build      ("build": "vite build")
npm run preview    ("preview": "vite preview")
```

## 6. 코드 버릇 (03_Bootstrap 전체)

- 문서 머리 순서: `charset` → `viewport` → `title` → Bootstrap `link`. JS 는 `</body>` 앞.
- 들여쓰기 4칸 (이 파일만 2칸).
- 자체 CSS 파일은 만들지 않고 클래스로만 꾸민다. 하나뿐인 예외가 캐러셀의 `style="min-height: 220px;"` 다.
- 클래스 순서: **컴포넌트 → 변형 → 유틸리티** (`card h-100 border-primary`, `btn btn-primary rounded-pill px-4`).
- id 는 `mainNav`, `lessonModal`, `lessonCarousel` 처럼 **카멜 표기**.
- `<button>` 에 `type="button"` 을 적는다. 폼을 보내는 06 의 버튼만 `type` 이 없다(기본값 `submit`).
