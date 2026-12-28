// 로그인, 회원가입 페이지에서만 연결한다.
const form = document.querySelector(".form");
const formMessage = document.querySelector(".form__message");

// 빈칸이나 글자 수가 틀리면 브라우저가 먼저 막고 안내한다. (required, minlength, type="email")
// 모두 맞게 적었을 때만 submit 이 일어나 아래 코드가 실행된다.
form.addEventListener("submit", function (event) {
    event.preventDefault(); // 보낼 서버가 없으므로 페이지가 넘어가지 않게 막는다.
    formMessage.textContent = form.dataset.message; // html 의 data-message 글을 보여 준다.
});
