// 🎁 블로그 도우미 무료판 받는 곳·설명서 (/free/) + 📣 Fanout Editor 소개 (/fanout/) — 12/5 사장님 "무료판은 내 사이트에서 받게, 설명서도, 광고도"
//   zip = site/assets/download/blog-helper-free.zip (node tools/free-build.js 가 만듦) → 사이트 /download/ 로 복사
module.exports = ({ fs, path, OUT, page, esc }) => {
  const ZIP_DIR = path.join(__dirname, 'assets', 'download');
  const ZIP = path.join(ZIP_DIR, 'blog-helper-free.zip');
  if (!fs.existsSync(ZIP)) return; // 무료판을 아직 안 만들었으면 두 쪽 다 안 만듦
  fs.mkdirSync(path.join(OUT, 'download'), { recursive: true });
  for (const f of fs.readdirSync(ZIP_DIR)) fs.copyFileSync(path.join(ZIP_DIR, f), path.join(OUT, 'download', f));
  let ver = '';
  try { ver = fs.readFileSync(path.join(ZIP_DIR, 'version.txt'), 'utf8').trim(); } catch (e) {} // free-build.js 가 같이 적음
  const mb = (fs.statSync(ZIP).size / 1048576).toFixed(1);
  const day = new Date(fs.statSync(ZIP).mtimeMs + 9 * 3600e3).toISOString().slice(0, 10);
  const H = (t) => `<h2 style="margin:28px 0 8px">${t}</h2>`;
  const ol = (a) => `<ol style="margin:0;padding-left:22px;line-height:1.8">${a.map((x) => `<li>${x}</li>`).join('')}</ol>`;
  const ul = (a) => `<ul style="margin:0;padding-left:22px;line-height:1.8">${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  const box = (h) => `<div class="box" style="white-space:normal">${h}</div>`;
  const ad = (from) => `<div class="box" style="white-space:normal;margin-top:28px;border-color:#3CCB7F;background:#f2fbf6"><b style="font-size:17px">Fanout Editor</b><p style="margin:6px 0 10px">무료판은 글쓰기 단계마다 도와주는 도구예요. 키워드 고르기부터 자료 조사·글·검수·사진·발행 확인까지 한 프로그램이 이어서 하게 하려면 Fanout Editor를 보세요.</p><a class="btn p" href="../fanout/?from=${from}">Fanout Editor 보기</a></div>`;

  // ── /free/ ──
  const free = `<h1>네이버 블로그 도우미 무료판</h1>
<p class="lead">네이버 블로그 글쓰기 자동화 도구 (크롬 확장 프로그램)예요. 무료이고, 가입 없이 써요.</p>
<div class="btns"><a class="btn p" href="../download/blog-helper-free.zip" download>무료판 받기 (${esc(ver ? 'v' + ver + ' · ' : '')}${mb}MB · ${day})</a><a class="btn" href="#install">설치 방법</a><a class="btn" href="#use">쓰는 법</a></div>
${H('들어 있는 것')}${box(ul([
    '<b>글쓰기 작업대</b> — 키워드 하나가 작업 한 건. 자료 넣기 → AI에게 글쓰기 요청 → 검수 → 사진 → 에디터에 넣기 → 점검 → 발행 순서로 안내해요.',
    '<b>AI에게 보내기</b> — 요청문을 claude.ai · 제미나이 · ChatGPT · 메타 AI 창에 넣어 줘요. AI 계정은 각자 쓰는 것으로 로그인해요.',
    '<b>글 검수</b> — 검수 요청문 + <b>숫자 카드</b>(글 속 날짜·금액·인원을 넣은 자료와 한 줄씩 대 보고 ✔ 맞음 · △ 비슷함 · ❓ 자료에 없음으로 표시) + 자료 문장을 너무 그대로 옮긴 곳 표시.',
    '<b>에디터에 넣기</b> — AI가 쓴 글을 소제목·인용구·목록 모양 그대로 네이버 글쓰기 화면에 넣어요.',
    '<b>글쓰기 단축키</b> — 소제목·인용구·글자색·정렬 같은 서식을 키 하나로.',
    '<b>검색 화면 패널</b> — 네이버에서 검색하면 오른쪽에 검색량·연관 검색어, 왼쪽에 실시간 순위가 떠요 (검색량은 네이버 API 키를 넣어야 보여요).',
    '<b>키워드 찾기</b> — 키워드 발굴기 · 키워드 상세 분석 (네이버 API 키 필요).',
  ]))}
${H('<a id="install"></a>설치 방법 (크롬)')}${box(ol([
    '위 <b>[무료판 받기]</b>를 눌러 zip 파일을 받아요.',
    'zip 파일을 오른쪽 클릭 → <b>압축 풀기</b>. <b>blog-helper-free</b> 폴더가 생겨요. 이 폴더는 지우거나 옮기지 마세요 (지우면 도우미도 같이 꺼져요). 문서 폴더처럼 오래 둘 곳에 두면 좋아요.',
    '크롬 주소창에 <b>chrome://extensions</b> 를 적고 Enter.',
    '오른쪽 위 <b>개발자 모드</b> 스위치를 켜요.',
    '왼쪽 위 <b>[압축해제된 확장 프로그램을 로드합니다]</b> → 아까 푼 <b>blog-helper-free</b> 폴더를 골라요 (폴더 안으로 들어가지 말고 그 폴더를 고른 채로 [폴더 선택]).',
    '주소창 오른쪽 퍼즐 모양 → <b>네이버 블로그 도우미 무료판</b> 옆 핀을 눌러 고정하면 툴바에서 바로 열려요.',
  ]))}
<p class="lead" style="margin-top:8px">크롬이 "개발자 모드 확장 프로그램"이라고 알려 주는 건 웹 스토어가 아닌 곳에서 받은 확장이라 그래요. 닫기를 누르면 돼요. 엣지·웨일도 같은 순서로 올릴 수 있어요 (엣지는 edge://extensions).</p>
${H('처음 설정')}${box(ol([
    '툴바의 도우미 단추 → <b>[도우미 열기]</b> → <b>[시작하기]</b>.',
    '<b>내 블로그 주소</b>를 적어요 (blog.naver.com/아이디). 블로그 이름은 썸네일 위에 찍히는 이름표예요 (비워도 돼요).',
    '<b>발행 카테고리</b>: 글 종류마다 올릴 카테고리 이름을 적어 두면 발행 창에서 저절로 골라요. 건너뛰어도 돼요.',
  ]))}
<p class="lead" style="margin-top:8px">네이버 API 키는 처음에 안 넣어도 돼요. 키가 필요한 기능(검색량·키워드 분석)을 쓰려고 하면 "키가 있어야 쓰는 기능이에요" 창이 뜨고, 거기서 설정으로 바로 가요.</p>
${H('<a id="apikey"></a>네이버 API 키 받는 법 (무료)')}${box(`<p style="margin:0 0 6px"><b>검색광고 API</b> — 검색 화면 패널의 PC·모바일 검색량, 키워드 발굴기, 키워드 분석의 검색량</p>${ol([
    '네이버 검색광고(searchad.naver.com)에 네이버 아이디로 로그인해요. 광고를 안 해도 가입만 하면 돼요.',
    '위 메뉴 <b>도구 → API 사용 관리</b>.',
    '<b>[네이버 검색광고 API 서비스 신청]</b> → 액세스라이선스와 비밀키가 생겨요. 고객 ID는 같은 화면 위쪽에 있어요.',
    '도우미 <b>⚙ 설정 → 🔑 API 키 → 검색량·연관키워드 박스</b> 칸에 세 개를 넣고 [키 저장].',
  ])}<p style="margin:14px 0 6px"><b>검색 오픈 API</b> — 문서 수(발행량), 검색 추이, 키워드 뉴스, 상위 블로그</p>${ol([
    '네이버 개발자센터(developers.naver.com)에 로그인 → <b>Application → 애플리케이션 등록</b>.',
    '사용 API에서 <b>검색</b>과 <b>데이터랩 (검색어트렌드)</b>를 골라요. 환경은 <b>WEB 설정</b> → 주소 칸에 http://localhost 를 적어요.',
    '등록하면 <b>Client ID</b>와 <b>Client Secret</b>이 나와요.',
    '도우미 <b>⚙ 설정 → 🔑 API 키 → 검색 오픈 API</b> 칸에 넣고 [키 저장].',
  ])}<p class="lead" style="margin:10px 0 0">키는 이 컴퓨터 크롬에만 저장되고 다른 곳으로 보내지 않아요.</p>`)}

${H('<a id="use"></a>쓰는 법 — 글 한 편')}${box(ol([
    '<b>① 키워드</b>: 작업대 왼쪽 칸에 키워드를 적고 [＋ 새 작업]. 새 작업은 <b>일반 글</b>로 시작해요. 뉴스 기사로 쓰는 글이면 <b>홈판형 글</b>, 판매 페이지로 쓰는 글이면 <b>쇼핑 글</b>로 글 종류를 바꿔요.',
    '<b>② 자료</b>: 기사·공고문·안내문 글을 붙여넣거나 PDF 파일을 넣어요. 이 자료가 글의 사실과 검수의 정답지가 돼요.',
    '<b>③ 글</b>: [글쓰기 요청문]을 눌러 보낼 AI를 고르면 그 AI 창에 요청문이 들어가요. AI 답을 복사해서 [복사한 AI 답 바로 넣기].',
    '<b>④ 내용 검수</b>: [검수 요청문]을 다른 AI에 보내요 (글 쓴 AI와 다른 AI가 좋아요). 답을 붙여넣으면 고칠 곳을 한 번에 반영하고, 숫자 카드가 자료와 한 줄씩 대 봐요. ❓ 줄은 직접 확인해요.',
    '<b>⑤ 사진</b>: 썸네일·본문 그림 요청문을 그림 AI에 보내고 받은 그림을 넣어요.',
    '<b>⑥ 에디터</b>: [에디터에 넣기]를 누르면 네이버 글쓰기 화면에 제목·본문·사진이 들어가요.',
    '<b>⑦ 점검 → ⑧ 발행</b>: 글쓰기 화면을 검사해 남은 이름표·빠진 사진을 알려 줘요. 발행은 직접 눌러요.',
  ]))}
<p class="lead" style="margin-top:8px">화면에 나오는 <b>하루</b>는 메타 AI(뮤즈)를 부르는 이름이에요. 다른 AI를 골라 써도 돼요.</p>
${H('주의')}${box(ul([
    'AI가 쓴 글의 사실(날짜·금액·대상)은 발행 전에 원문으로 꼭 확인해 주세요. 숫자 카드가 도와주지만 다 잡지는 못해요.',
    '남의 블로그 글·언론사 사진을 그대로 옮기지 마세요. 자료는 공식 안내·보도자료를 쓰는 게 안전해요.',
    'AI 사이트·네이버 로그인은 내 크롬에서 직접 해요. 도우미는 비밀번호를 받지 않아요.',
  ]))}
${H('새 판으로 바꾸기')}${box(ol([
    '이 쪽에서 새 zip을 받아 압축을 풀어요.',
    '예전 <b>blog-helper-free</b> 폴더 안의 파일을 새 파일로 덮어써요 (같은 폴더에).',
    'chrome://extensions 에서 네이버 블로그 도우미 무료판의 <b>↻</b>를 누르고, 열려 있던 네이버 글쓰기 탭은 새로 고침.',
  ]))}
<p class="lead" style="margin-top:8px">문의: <a href="mailto:eleode122@gmail.com" style="text-decoration:underline">eleode122@gmail.com</a></p>
${ad('free-page')}`;
  fs.mkdirSync(path.join(OUT, 'free'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'free', 'index.html'), page('네이버 블로그 도우미 무료판 받기·설명서', free, { depth: 1, desc: '네이버 블로그 글쓰기 크롬 확장 무료판 — 받기, 설치 방법, 쓰는 법' }));

  // ── /fanout/ ──
  const row = (a, b, c) => `<tr><td style="padding:8px;border-top:1px solid var(--line)">${a}</td><td style="padding:8px;border-top:1px solid var(--line);text-align:center">${b}</td><td style="padding:8px;border-top:1px solid var(--line);text-align:center">${c}</td></tr>`;
  const fo = `<h1>Fanout Editor</h1>
<p class="lead">네이버 블로그 글 한 편을 키워드에서 발행 확인까지 한 프로그램이 이어서 하게 만든 윈도우 프로그램이에요. 이 사이트 운영자가 매일 블로그 글을 쓰며 쓰고 있어요.</p>
${H('하는 일')}${box(ol([
    '<b>글감</b> — 검색 트렌드·채용 공고·공식 발표에서 글감을 골라 작업으로 만들어요.',
    '<b>자료 조사</b> — AI가 공식 원본(보도자료·공고문·안내문)을 찾아 모으고, 프로그램이 그 원문을 직접 받아 둬요.',
    '<b>글쓰기</b> — 자료 조사·본문 모양·말투·썸네일·본문 그림을 칸마다 골라 조합해 써요.',
    '<b>검수</b> — 글 쓴 AI와 다른 AI가 검수하고, 숫자 카드가 글 속 숫자를 원문과 한 줄씩 대 봐요. 원문을 너무 닮은 문장은 말을 바꿔 다시 써요.',
    '<b>그림</b> — 썸네일·요약 카드를 그림 AI로 그리고, 그림 속 글자가 맞는지 다시 확인해요.',
    '<b>에디터·발행</b> — 네이버 글쓰기 화면에 넣고 발행 창을 채운 뒤, 발행된 글을 기록해요.',
    '<b>블로그 여러 개</b> — 블로그마다 프로필 상자를 따로 두고 AI 로그인은 한 번만.',
  ]))}
${H('무료판과 다른 점')}<div class="box" style="white-space:normal;padding:0;overflow:auto"><table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th style="padding:8px;text-align:left">기능</th><th style="padding:8px">무료판</th><th style="padding:8px">Fanout Editor</th></tr>
${row('요청문을 AI 창에 넣기', 'O', 'O')}${row('AI 답을 받아 다음 단계로 저절로', '손으로 붙여넣기', '저절로')}${row('검수 + 숫자 카드', 'O', 'O + 닮은 문장 말 바꾸기 저절로')}${row('자료 조사·글·말투·그림을 칸마다 골라 조합', 'X', 'O')}${row('그림 글자 확인', 'X', 'O')}${row('글감 창구 (트렌드·채용·공식 발표)', 'X', 'O')}${row('블로그 여러 개', 'X', 'O')}</table></div>
${H('받는 법')}${box('<p style="margin:0">지금은 판매 준비 중이에요. 출시 소식을 받고 싶으면 메일로 알려 주세요: <a href="mailto:eleode122@gmail.com?subject=Fanout%20Editor%20%EC%B6%9C%EC%8B%9C%20%EC%86%8C%EC%8B%9D" style="text-decoration:underline">eleode122@gmail.com</a></p>')}
<p style="margin-top:22px"><a class="btn" href="../free/">무료판 먼저 써 보기</a></p>`;
  fs.mkdirSync(path.join(OUT, 'fanout'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'fanout', 'index.html'), page('Fanout Editor — 네이버 블로그 글을 키워드부터 발행까지', fo, { depth: 1, desc: '네이버 블로그 글 한 편을 글감·자료 조사·글·검수·그림·발행까지 한 프로그램에서 이어서 하는 윈도우 프로그램' }));
};
