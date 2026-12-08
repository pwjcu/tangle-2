import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import ts from "typescript";
const require = createRequire(import.meta.url);
require.extensions[".ts"] = (module, filename) => module._compile(ts.transpileModule(readFileSync(filename, "utf8"), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true },
}).outputText, filename);
delete process.env.NEXT_PUBLIC_SUPABASE_URL;
delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
delete process.env.QUOTE_WORKFLOW_ENABLED;
delete process.env.OPENAI_API_KEY; // 테스트는 외부 AI 없이 대체 로직만 검증합니다.
const root = path.resolve(import.meta.dirname, "..");
const recommendations = require(path.join(root, "lib/서울경험추천.ts"));
const items = recommendations.clinicRecommendations;
assert.equal(items.length, 39);
assert.equal(new Set(items.map((item) => item.id)).size, 39);
const expected = {
  "general-dermatology": ["바른피부과의원", "동양프라자"],
  "skin-injections": ["네스트의원", "이경연"], "rituo": ["닥터미 의원", "전윤주", "이서하"],
  "gouri": ["레디피부과"], "fillers": ["닥터디자이너의원", "조재홍", "김주하"], "onda": ["아르나의원", "이현아", "그램한의원"], "neck-wrinkles": ["릴리브의원"], "instant-glow": ["레디피부과", "서울원피부과", "동안의원"], "face-contour-injection": ["마이어스클리닉", "더모톡신", "에비앙스의원"], "sofwave-toning-hair-removal": ["신사디온", "박지영"],
  "custom-hand-injections": ["드네의원", "신예진", "소은의원", "김소은"],
  "thread-lifting-fillers": ["압토스", "페이스플러스", "박정근", "창피부과", "김창식"],
  "acne-scars": ["창피부과", "김창식"], "acne-hair-removal": ["채선경", "선릉 라엘르", "대치동?"],
  "hair-transplant": ["비절개", "참닥터", "김주용", "뉴헤어모발성형외과", "1,693모낭"], "nose": ["이지성", "자가늑", "안승현", "김주연", "4월31일성형외과", "김찬우", "진피"],
  "facial-contouring": ["안승현", "박정근"], "eyes": ["배인호", "조셉성형외과", "디엠성형외과", "빵트임"], "breast": ["더 성형외과", "옥재진", "바노바기 성형외과", "반재상", "위시 성형외과", "윈느 성형외과", "김의건", "/guide/breast"],
  "fat-removal": ["비공개"], "under-eyes": ["데이터 부족"], "face-lift": ["온리프", "제이준", "브라운", "닥터미"],
  "profound": ["닥터스의원 신사", "성현철", "기계 없앤다함"],
  "thermage": ["바비리팅 의원", "원장님들"], "shape-consulting": ["창피부과", "김창식"],
  "eyebrow-tattoo": ["드보라 성형외과"], "renuvion-general-skin": ["리뉴비온", "신사 더힐"],
  "inmode": ["시간보장", "뷰티앤영"], "ulthera-thermage-output": ["강한 출력", "뷰앤플 의원"],
  "body-care": ["모드니", "바디웰", "터한의원"], "face-custom": ["서울탑초이스의원", "덴서티"], "lip-filler": ["르디테의원", "레스틸렌 키스"],
  "nasolabial": ["진성형외과"], "orthodontics": ["리마치과"], "implant": ["강남플란트치과의원", "상위 1%"], "whitening": ["연세미치과", "오금역", "양심적인 가격"], "global-skin": ["데이뷰의원 강남점", "데이뷰의원 명동", "세라미크의원", "이종진", "70%", "daybeau-gangnam", "ceramique-myeongdong", "우동진"],
  "skin-doctors-top": ["도미옥", "나의계절의원", "김근영", "비엘성형외과", "조한결"], "massage": ["레비나스", "드네의원", "어메이징빅토리아", "금단비가", "약손명가", "위뷰티"],
};
for (const [id, keywords] of Object.entries(expected)) {
  const item = items.find((row) => row.id === id);
  assert.ok(item, id);
  for (const keyword of keywords) assert.ok(JSON.stringify(item).includes(keyword), id + ": " + keyword);
}
assert.equal(items.filter((row) => row.status === "insufficient").length, 1);
assert.equal(items.find((row) => row.id === "breast").providers.length, 10);
assert.equal(items.filter((row) => row.status === "withheld").length, 1);
assert.ok(items.filter((row) => ["insufficient", "withheld"].includes(row.status)).every((row) => row.providers.length === 0));
assert.equal(items.find((row) => row.id === "acne-hair-removal").providers[0].clinic, null);
assert.equal(items.find((row) => row.id === "nose").providers.length, 3);
assert.equal(items.find((row) => row.id === "nose").providers.find((p) => p.doctors.includes("김주연")).clinic, "에이비성형외과");
assert.equal(items.find((row) => row.id === "nose").providers.find((p) => p.doctors.includes("이지성")).clinic, "뷔엘성형외과");
assert.deepEqual(items.filter((row) => row.category === "dental").map((row) => row.id), ["orthodontics", "implant", "whitening"]);
assert.equal(recommendations.getClinicRecommendations("", "dental").length, 3);
assert.deepEqual(recommendations.clinicGroups.map((group) => group.id), ["skin", "surgery", "dental"]);
assert.ok(items.flatMap((row) => row.providers).filter((p) => /대구/.test(p.location_hint ?? "") || /대구/.test(p.address ?? "")).every((p) => p.region === "대구"), "대구 병원은 (대구) 표시");
assert.ok(!JSON.stringify(recommendations.clinicRecommendationMeta).includes("서울 한정"));
assert.ok(recommendations.clinicRecommendationMeta.trust_note.includes("광고"));
assert.equal(items.filter(recommendations.hasFirsthand).length, 6);
assert.equal(items.flatMap((row) => row.providers).filter((p) => p.experience).length, 7);
for (const item of items.filter((row) => row.providers.some((provider) => !provider.experience))) {
  assert.ok(recommendations.clinicConsultationChecks[item.id], "상담 확인 항목 누락: " + item.id);
}
const privateWords = ["남편", "시부모", "막내", "아이돌", "1억", "지인 친척"];
for (const word of privateWords) assert.ok(!JSON.stringify(items).includes(word), "사적인 표현 제외: " + word);
assert.ok(!items.find((row) => row.id === "skin-doctors-top").providers.some((p) => ["창피부과", "드네의원"].includes(p.clinic)), "겹치는 병원 제외");
assert.equal(recommendations.getClinicRecommendations(" 김창식 ").length, 3);
assert.equal(recommendations.getClinicRecommendations("써마지").length, 2);
assert.equal(recommendations.getClinicRecommendations("김창식 흉터").length, 1);
assert.equal(recommendations.getClinicRecommendations("가상의 없는 병원").length, 0);
assert.equal(recommendations.getClinicRecommendations("", "body").length, 2);
assert.ok(!recommendations.getClinicRecommendationsForQuestion("코스 추천").some((item) => item.id === "nose"));
assert.ok(!recommendations.getClinicRecommendationsForQuestion("눈썹문신").some((item) => item.id === "eyes"));
assert.ok(recommendations.getClinicRecommendationsForQuestion("코 수술").some((item) => item.id === "nose"));
assert.ok(recommendations.findClinicRecommendationText("프로파운드").includes("장비 운영 여부는 방문 전에 확인"));
assert.ok(recommendations.clinicRecommendations.every((item) => item.summary && item.summary.length <= 60), "모든 분야에 짧은 소개");

const { safeReturnPath, approvedPartner, positivePrice } = require(path.join(root, "lib/견적권한.ts"));
for (const value of ["https://evil.test", "//evil.test", "/\\evil.test", "/auth/callback", "/\nother"]) assert.equal(safeReturnPath(value), "/");
assert.equal(safeReturnPath("/request?x=1"), "/request?x=1");
assert.equal(approvedPartner({ tangle_approved: true, tangle_role: "clinic" }), true);
assert.equal(approvedPartner({ tangle_approved: false, tangle_role: "clinic" }), false);
assert.equal(approvedPartner({ role: "admin" }), false);
for (const value of [true, null, "", " ", Infinity, -1]) assert.equal(positivePrice(value), null);

const request = (body) => new Request("http://localhost/api/test", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
const route = (name) => require(path.join(root, "app/api", name, "route.ts"));
const recommendation = route("recommend-course").POST;
let successCount = 0, noResultCount = 0;
for (const concern of ["탄력/리프팅", "주름/노화", "피부결·모공", "톤업/색소", "여드름·흉터", "회복/항노화", "바디라인"]) {
 for (const budget of [50, 80, 120, 180, 250]) {
  for (const downtime of ["low", "medium", "high"]) {
   const response = await recommendation(request({ concern, budget, downtime, age: "30대", goal: "자연스럽게 정리" }));
   const body = await response.json();
   if (response.status === 422) { noResultCount++; continue; }
   assert.equal(response.status, 200, JSON.stringify(body));
   assert.ok(body.items.length >= 1 && body.items.length <= 3);
   assert.ok(body.totalPriceRange.max <= budget);
   assert.ok(body.totalPriceRange.min <= body.totalPrice);
   assert.ok(body.totalPrice <= body.totalPriceRange.max);
   assert.equal(body.explanationSource, "catalog");
   assert.equal(new Set(body.items.map((item) => item.name)).size, body.items.length);
   assert.ok(Math.abs(body.items.reduce((sum, item) => sum + item.priceMax, 0) - body.totalPriceRange.max) < 0.001);
   successCount++;
  }
 }
}
for (const budget of [true, null, {}, "", "Infinity", -1, 10001]) {
 const response = await recommendation(request({ concern: "탄력/리프팅", budget, downtime: "low", age: "30대", goal: "자연스럽게 정리" }));
 assert.equal(response.status, 400);
}
const chat = route("chat").POST;
assert.equal((await chat(request({ message: "" }))).status, 400);
assert.equal((await chat(request({ message: "a".repeat(18000) }))).status, 413);
for (const [query, expectedText] of [["리쥬란 병원", "네스트"], ["써마지 600샷 가격", "2,279,750원"], ["치과 임플란트 가격", "임플란트"], ["채선경 원장", "확인 중"], ["고우리 병원", "레디피부과"], ["가슴 보형물 뭐가 좋아요", "/guide/breast"], ["모티바 병원", "바노바기"]]) {
 const response = await chat(request({ message: query }));
 assert.equal(response.status, 200);
 const body = await response.json();
 assert.ok(body.reply.includes(expectedText), query + ": " + body.reply);
 assert.equal(body.aiAvailable, false);
}
const prices = require(path.join(root, "lib/공개시술가격.ts"));
const thermage600 = prices.getPublicPriceGroups("써마지").filter((group) => group.variant === "FLX 600샷");
const event = thermage600.find((group) => group.kind === "event" && group.taxKnown);
assert.deepEqual(event.samples.map((sample) => sample.totalWon), [1969000, 2035000, 2420000, 2695000]);
assert.equal(event.averageWon, 2279750);
assert.equal(event.medianWon, 2227500);
assert.equal(thermage600.find((group) => group.kind === "intro").averageWon, null);
assert.equal(thermage600.find((group) => !group.taxKnown).averageWon, null);
assert.ok(prices.findPublicPriceAnswer("리쥬란 아이 1cc 가격").includes("아이 1cc"));
assert.ok(!prices.findPublicPriceAnswer("리쥬란 아이 1cc 가격").includes("HB"));
{
 const questions = await route("ai/questions").POST(request({ treatment: "리쥬란", concern: "모공", language: "ko" }));
 assert.equal(questions.status, 200);
 const sheet = (await questions.json()).sheet;
 assert.ok(sheet.sections.length >= 4 && sheet.sections.every((section) => section.items.length > 0), "질문지 기본 섹션");
 assert.equal((await route("ai/questions").POST(request({ treatment: "", language: "ko" }))).status, 400);
 const enSheet = await (await route("ai/questions").POST(request({ treatment: "Thermage", language: "en" }))).json();
 assert.ok(/doctor/i.test(JSON.stringify(enSheet.sheet)), "영문 질문지");
 const ad = await (await route("ai/review-check").POST(request({ text: "체험단으로 소정의 원고료를 받아 작성했어요. 인생병원 무조건 강추! 예약은 링크로", language: "ko" }))).json();
 const honest = await (await route("ai/review-check").POST(request({ text: "작년 3월에 코 재수술 받았어요. 붓기가 3주 정도 가서 불편했고 비용은 650만원. 아쉬운 점은 상담이 짧았던 것.", language: "ko" }))).json();
 assert.ok(ad.result.score >= 60 && honest.result.score < 35, "후기 광고 판별 기본 규칙 " + ad.result.score + "/" + honest.result.score);
 assert.equal((await route("ai/review-check").POST(request({ text: "a".repeat(3001) }))).status, 400);
 assert.equal((await route("ai/translate").POST(request({ text: "I am allergic to anesthesia", language: "en", direction: "toKorean" }))).status, 503);
 assert.equal((await route("ai/translate").POST(request({ text: "hi", direction: "sideways" }))).status, 400);
}
{
 // 다른 사이트에서 AI API를 대신 부르면 거부
 const cross = new Request("http://localhost/api/chat", { method: "POST", headers: { origin: "https://evil.example", "content-type": "application/json" }, body: JSON.stringify({ message: "리쥬란" }) });
 assert.equal((await route("chat").POST(cross)).status, 403);
 // 후기 이벤트·모델 할인 글
 const event = await (await route("ai/review-check").POST(request({ text: "리뷰 이벤트로 모델 할인 받고 다녀왔어요. 강력 추천!", language: "ko" }))).json();
 assert.ok(event.result.signals.some((signal) => signal.includes("후기 이벤트")), "후기 이벤트 신호");
 // 사진 검사: 동의 없이는 AI로 보내지 않음
 assert.equal((await route("ai/photo-check").POST(request({ image: "data:image/jpeg;base64,AAAA", consent: false }))).status, 400);
 const photo = require(path.join(root, "lib/사진검사.ts"));
 const bytes = (text) => new TextEncoder().encode(text);
 assert.ok(photo.inspectPhoto(bytes("xmp digitalsourcetype trainedAlgorithmicMedia"), "image/jpeg", 800, 1000).score >= 90, "AI 표준 표시");
 assert.ok(photo.inspectPhoto(bytes("tEXtparameters a girl, Steps: 30, Sampler: Euler"), "image/png", 1024, 1024).score >= 90, "생성 설정값");
 assert.ok(photo.inspectPhoto(bytes("Software Meitu"), "image/jpeg", 900, 1200).score >= 70, "보정 앱");
 assert.ok(photo.inspectPhoto(bytes("plain"), "image/jpeg", 900, 1200).score < 50, "흔적 없음");
 // 검증 병원 신청
 const apply = route("verified-apply").POST;
 const origin = { origin: "http://localhost", "content-type": "application/json" };
 const applyRequest = (body) => new Request("http://localhost/api/verified-apply", { method: "POST", headers: origin, body: JSON.stringify(body) });
 const base = { clinic: "테스트의원", doctor: "홍길동", specialty: "피부과 전문의", address: "서울 강남구 테스트로 1", contact_name: "김담당", contact_phone: "010-1234-5678", performs_surgery: false, consent: true,
   declarations: { license: true, education: true, criminal: true, malpractice: true, sanction: true, direct: true } };
 assert.equal((await apply(applyRequest({ ...base, declarations: { license: true } }))).status, 400, "자기신고 누락");
 assert.equal((await apply(applyRequest({ ...base, performs_surgery: true }))).status, 400, "수술하면 CCTV 확인 필요");
 assert.equal((await apply(applyRequest({ ...base, consent: false }))).status, 400, "동의 필요");
 const accepted = await apply(applyRequest(base));
 assert.equal(accepted.status, 202, "DB 연결 전에는 카카오 채널용 신청서 반환");
 assert.ok((await accepted.json()).text.includes("테스트의원"));
 assert.equal((await apply(new Request("http://localhost/api/verified-apply", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(base) }))).status, 403, "출처 없는 신청 거부");
 const verified = require(path.join(root, "lib/검증병원.ts"));
 const verifiedApply = require(path.join(root, "lib/검증신청.ts"));
 assert.ok(!JSON.stringify(verified.verificationCriteria).match(/국적|화교|혈통/), "국적·출신은 검증 기준이 아님");
 assert.ok(!verifiedApply.requiredDocuments.some((doc) => doc.includes("범죄경력회보서")), "범죄경력회보서 요구 금지");
 assert.ok(verified.verificationCriteria.every((item) => typeof item.basis === "string" && item.basis.length > 0), "검증 근거 구분 표기 필수");
 assert.equal((await route("ai/translate").POST(request({ text: "hello", language: "en", direction: "toKorean", aiConsent: false }))).status, 400, "번역은 외부 AI 동의 필수");
 assert.ok((await route("chat").POST(request({ message: "리쥬란", aiConsent: false }))).headers.get("cache-control")?.includes("no-store"), "AI 응답 캐시 금지");
}
const imageRequest = request({ image: "PRIVATE_IMAGE_NOT_TO_BE_READ" });
assert.equal((await route("image-consult").POST(imageRequest)).status, 503);
assert.equal(imageRequest.bodyUsed, false);
assert.equal((await route("my-requests").GET()).status, 503);
assert.equal((await route("partner-requests").GET()).status, 503);
const quoteRequest = new Request("http://localhost/api/requests", { method: "POST", headers: { origin: "http://localhost", "content-type": "application/json" }, body: "{}" });
assert.equal((await route("requests").POST(quoteRequest)).status, 503);
assert.equal((await route("requests").POST(request({}))).status, 403);
const status = await route("quote-status").GET();
assert.deepEqual(await status.json(), { enabled: false });
const guide = require(path.join(root, "lib/가슴성형가이드.ts"));
assert.deepEqual(guide.breastGuidePriority.map((item) => item.title), ["의사 실력", "체형과 체질", "수술 방법", "보형물 브랜드"]);
assert.deepEqual(guide.breastImplants.map((item) => item.id), ["mentor-smooth", "mentor-xtra", "mentor-boost", "bouns", "motiva"]);
assert.ok(guide.breastImplants.every((item) => (item.facts ?? []).every((fact) => fact.url.startsWith("https://"))));
assert.ok(JSON.stringify(guide.breastImplants).includes("SmoothSilk"), "모티바는 텍스쳐가 아닌 매끈한 표면");
assert.ok(guide.formatBreastGuideText().includes("진단이나 병원·제품 추천이 아닙니다"));
const partners = require(path.join(root, "lib/협업병원.ts"));
const languages = ["ko", "en", "zh", "ja", "th"];
const filled = (text) => languages.every((lang) => typeof text?.[lang] === "string" && text[lang].trim().length > 0);
for (const clinic of partners.partnerClinics) {
  assert.ok(filled(clinic.name) && filled(clinic.area) && filled(clinic.highlights), clinic.id + " 5개 언어");
  assert.ok(clinic.links.length > 0 && clinic.links.every((link) => /^(https:\/\/|tel:\+82)/.test(link.url)), clinic.id + " 링크");
  assert.ok(items.some((row) => row.providers.some((p) => p.partner_id === clinic.id)), clinic.id + " 경험 추천과 연결");
}
for (const row of items) for (const p of row.providers) if (p.partner_id) assert.ok(partners.partnerClinicById(p.partner_id), "없는 협업 병원 id: " + p.partner_id);
const guideGlobal = require(path.join(root, "lib/글로벌가이드.ts"));
for (const section of guideGlobal.globalGuideSections) for (const tip of section.tips) assert.ok(filled(tip.text), section.id + " 번역 누락: " + tip.text.ko);
for (const phrase of guideGlobal.staffPhrases) assert.ok(filled(phrase.text), "직원용 문장 번역 누락: " + phrase.id);
for (const plan of ["skin", "surgery"]) for (const stay of ["short", "long"]) for (const section of guideGlobal.globalGuideSections) assert.ok(guideGlobal.tipsFor(section, plan, stay).length >= 3, section.id + " " + plan + " " + stay);
assert.ok(guideGlobal.tipsFor(guideGlobal.globalGuideSections[0], "surgery", "short").some((tip) => tip.text.en.includes("insurance")));
assert.ok(!guideGlobal.tipsFor(guideGlobal.globalGuideSections[0], "skin", "short").some((tip) => tip.text.en.includes("insurance")));
const i18n = require(path.join(root, "lib/i18n.ts"));
for (const lang of languages) assert.ok(i18n.translations[lang]["nav.global"], "nav.global " + lang);
const partner = require(path.join(root, "lib/파트너.ts"));
assert.ok(partner.drAideePartner.disclosure.includes("운영진") && partner.drAideePartner.disclosure.includes("광고"), "운영진 브랜드의 광고임을 밝혀야 함");
assert.ok(partner.partnerShopHref("test").startsWith("https://doctoraidee.com/"));
console.log("추천 병원 39개 분야·가슴성형 가이드·파트너 표기 원문·검색·정보상태, 인증권한·외부전송 차단 검증 통과");
console.log("추천 105개 조건 검증 통과: 결과 " + successCount + "개, 자료 부족 " + noResultCount + "개");
