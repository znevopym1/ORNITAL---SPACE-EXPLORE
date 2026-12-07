# ORBITAL: DEEP SPACE — Netlify 수정본

## Netlify에 배포하는 가장 안전한 방법

1. ZIP을 압축 해제합니다.
2. `ORBITAL-DEEP-SPACE-FIXED` 폴더를 엽니다.
3. **폴더 안의 파일과 폴더 전체**를 Netlify 수동 배포 영역에 올립니다.
   - `index.html`이 배포 루트 바로 아래에 있어야 합니다.
   - `main.js`도 `index.html`과 같은 위치에 있어야 합니다.
   - `src/` 폴더는 `main.js`와 같은 위치에 있어야 합니다.
4. 배포 후 사이트 주소에 `/main.js`를 붙여 접속했을 때 JavaScript 코드가 보이는지 확인합니다.
5. `/src/main.js`도 같은 방식으로 확인합니다.

## 파일 구조

```text
index.html
main.js
style.css
netlify.toml
package.json
README.md
src/
  main.js
  player.js
  ship.js
  flight.js
  planets.js
  exploration.js
  combat.js
  ai.js
  navigation.js
  audio.js
  storage.js
  ui.js
assets/
  models/
  textures/
  sounds/
```

## 404 오류 관련

- `index.html`은 루트의 `./main.js`를 불러옵니다.
- 루트 `main.js`가 실제 게임 코드인 `./src/main.js`를 불러옵니다.
- 따라서 Netlify의 Publish directory는 반드시 `.`(프로젝트 루트)여야 합니다.
- `api.github.com`, Amplitude, Gravatar, `access-control` 요청은 이 프로젝트 코드에서 사용하지 않습니다. 이 요청들이 계속 보이면 Netlify 사이트에 이전 CODE BREAKER 파일이 남아 있거나, 다른 브라우저 확장/삽입 스크립트에서 발생하는 요청일 수 있습니다.

## 실행

Three.js는 고정 버전 CDN을 통해 로드됩니다. 인터넷 연결이 필요합니다.
이 프로젝트는 외부 GitHub API나 Amplitude 설정 API를 호출하지 않습니다.
