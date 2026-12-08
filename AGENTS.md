# 월하 타로 — AI 관리 안내

정적 사이트예요. 빌드 과정 없이 파일을 고치면 바로 반영돼요.

## 구조
- index.html: 화면과 동작 전부 (카드 그림 SVG, 뽑기 연출, 카드 사전, 기록)
- data/cards.json: 카드 78장 풀이. 필드: id, arcana, suit, no, name, en, kw_up, kw_rev, up, rev, love_up, love_rev, money_up, money_rev, work_up, work_rev, study_up, study_rev, advice, yn(yes/no/maybe)
- data/spreads.json: {categories:[{id,title,sub}], spreads:[...]}. 스프레드 필드: id, cat, title, sub({M}=이번 달, {Y}=대상 연도), topic(general/love/money/work/study/choice/yesno), lock(day/week/month/year, 기간 동안 결과 고정), ask(질문이 없을 때 쓸 QT 주제), badge, ph(입력 예시), positions[{name, hint, topic(선택), adv(조언 덧붙임)}]
- site.json: 사이트 이름, 자매 사이트 링크, 광고 코드(head, home, result, card). 비어 있으면 광고 칸은 숨겨져요.
- tools/validate.mjs: 데이터 검사기

## 규칙
- 풀이 문장은 해요체, 짧고 다정하게. 이모지 금지. 숫자는 아라비아 숫자.
- 카드 id와 스프레드 id는 바꾸지 마세요. 공유 링크(#love, #c-major-17)와 사용자 기록이 깨져요.
- localStorage 키 moontarot-history-v1, moontarot-lock-v1은 유지하세요.
- 새 스프레드는 spreads.json에 추가만 하면 첫 화면에 자동으로 나와요. id에 home, cards, mine, c-·r-로 시작하는 이름은 쓸 수 없어요.
- 데이터를 고친 뒤 꼭 `node tools/validate.mjs`를 실행해 "문제없음"을 확인하세요.
- 운세는 재미용이라는 하단 안내 문구는 지우지 마세요.

## 질문 읽기와 풀이 문장
- index.html의 QT 목록: 질문에 든 단어로 주제(재회, 이별, 고백, 연락, 마음, 일, 시험, 돈, 도전, 사람, 이동)를 알아채요. 위에 있는 주제가 먼저 맞아요. 주제마다 [이름, 단어 목록, 첫 문장, 좋음 문장들, 보통 문장들, 나쁨 문장들] 순서예요.
- frame, kwLine, summary의 문장 후보 중 하나가 골라져요. 기록마다 seed가 저장돼서 다시 볼 때 같은 문장이 나와요.
- 고정 기간: 오늘(자정), 이번 주(월요일), 이번 달(1일), 월별 운세(11월부터 다음 해 카드).

## 검색 노출
- cards/*.html, cards/index.html, sitemap.xml, robots.txt는 `node tools/build-pages.mjs`가 만들어요. 직접 고치지 말고, data/cards.json을 고친 뒤 이 명령을 다시 실행하세요.
- site.json의 url은 사이트 주소예요. 도메인을 바꾸면 여기와 index.html의 canonical, og 태그를 함께 바꾸고 build-pages를 다시 실행하세요.
- .nojekyll은 지우지 마세요. 지우면 첫 화면에 README가 떠요.

## 카드 그림
- img/cards/<카드 id>.webp: 파멜라 콜먼 스미스의 1909년 원판(퍼블릭 도메인, 위키미디어 공용 스캔)을 색 보정해 320px로 줄인 그림이에요.
- 1971년 이후판이나 유니버설 웨이트처럼 다시 색칠한 판본 이미지는 저작권이 있으니 절대 넣지 마세요.
- 'Rider-Waite'는 상표라 사이트 이름이나 홍보 문구에 쓰지 마세요. 하단의 원판 출처 문구는 지우지 마세요.
