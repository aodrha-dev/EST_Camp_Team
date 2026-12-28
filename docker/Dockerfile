# 켜는 방법은 compose.yaml 에 있다.
# 사이트를 고쳤으면 사이트 폴더에서 아래 줄로 site 를 새로 복사하고 다시 켠다.
#   cp -R index.html script.js html css image ../docker/site/
FROM nginx:alpine
COPY site /usr/share/nginx/html
# 내 컴퓨터의 파일 권한이 그대로 복사되므로 웹 서버가 읽을 수 있게 한다.
RUN find /usr/share/nginx/html -name .DS_Store -delete && chmod -R a+rX /usr/share/nginx/html
