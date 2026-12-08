# 월하 타로

무료 타로 사이트. 오늘의 타로, 주간·월간·월별 운세, 연애(속마음·재회·연락·썸·고백·궁합), 재물·성공·학업, 고민 해결 타로와 78장 카드 사전.

## 배포 (GitHub Pages, 무료)
1. GitHub에서 새 저장소를 만들어요 (예: moontarot, Public).
2. 이 폴더의 **내용물**(index.html, site.json, data, tools 등)을 끌어다 올려요. 폴더째 올리지 마세요.
3. Settings → Pages → Source를 "Deploy from a branch", main / (root)로 저장해요.
4. 1~2분 뒤 https://아이디.github.io/저장소이름/ 에서 열려요.

## 광고
site.json의 ads 칸에 광고 코드(애드센스, 애드핏 등)를 넣으면 그 자리에 나타나요.
- head: 페이지 머리에 넣는 코드
- home: 첫 화면 / result: 풀이 결과 아래 / card: 카드 사전 상세 페이지

## 수정
데이터를 고친 뒤 `node tools/validate.mjs`로 검사하세요. 자세한 규칙은 AGENTS.md를 보세요.
