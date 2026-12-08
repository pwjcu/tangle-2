"use client";

import Link from "next/link";
import { openTangleChat } from "./components/AI열기";
import SiteHeader from "./components/사이트헤더";
import TangleXDrAidee from "./components/탱글x닥터에이디";
import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";
import type { SupportedLanguage } from "../lib/i18n";
import { displayCategoryName, treatmentCategories } from "../lib/siteContent";
import HomeExplore from "./components/홈탐색";
import DataStorySection from "./components/데이터스토리";
import LiquidGlassPrism from "./components/리퀴드프리즘";
import { globalGuideCopy } from "../lib/글로벌가이드";
import { useLanguage } from "./components/LanguageProvider";
import Arrow from "./components/화살표";

const homeContent: Record<
  SupportedLanguage,
  {
    heroEyebrow: string;
    heroTitle: string[];
    heroBody: string;
    secondaryCta: string;
    categoryEyebrow: string;
    categoryTitle: string[];
  }
> = {
  ko: {
    heroEyebrow: "광고 없는 병원 정보",
    heroTitle: ["병원 가기 전,", "탱글에서 먼저", "확인하세요."],
    heroBody:
      "광고 없이 선별한 피부·성형·치과 병원 정보와 서울 병원의 규격별 공개 시술 가격을 한눈에 비교하세요.",
    secondaryCta: "시술 가격 비교하기",
    categoryEyebrow: "시술 가격",
    categoryTitle: ["상담 전에, 가격부터"],
  },
  en: {
    heroEyebrow: "AD-FREE KOREA CLINIC GUIDE",
    heroTitle: ["Compare Korean clinics", "and published prices", "before you book"],
    heroBody:
      "Tangle organizes ad-free skin, plastic surgery, and dental clinic information, published procedure prices by specification, and AI consultation tools for international patients.",
    secondaryCta: "Compare prices",
    categoryEyebrow: "Price index",
    categoryTitle: ["Treatment categories", "at a glance"],
  },
  zh: {
    heroEyebrow: "无广告韩国医院指南",
    heroTitle: ["预约韩国医院前", "先查公开价格与", "可靠诊疗信息"],
    heroBody:
      "Tangle 整理无广告的皮肤科、整形外科与牙科医院信息、按规格分类的公开项目价格，以及支持多语言的 AI 咨询工具。",
    secondaryCta: "查看价格表",
    categoryEyebrow: "项目类别",
    categoryTitle: ["项目类别", "一目了然"],
  },
  ja: {
    heroEyebrow: "広告なしの韓国クリニックガイド",
    heroTitle: ["韓国のクリニック予約前に", "公開価格と情報を", "まとめて確認"],
    heroBody:
      "Tangle は広告なしの皮膚科・美容整形・歯科情報、規格別の公開施術価格、多言語対応のAI相談ツールをひとつにまとめています。",
    secondaryCta: "価格を比較",
    categoryEyebrow: "施術カテゴリ",
    categoryTitle: ["施術カテゴリ", "一覧で確認"],
  },
  th: {
    heroEyebrow: "คู่มือคลินิกเกาหลีไร้โฆษณา",
    heroTitle: ["เทียบข้อมูลคลินิก", "และราคาเปิดเผย", "ก่อนนัดปรึกษาในเกาหลี"],
    heroBody:
      "Tangle รวมข้อมูลคลินิกผิวหนัง ศัลยกรรม และทันตกรรมแบบไม่มีโฆษณา เปรียบเทียบราคาหัตถการตามสเปก พร้อมเครื่องมือ AI ช่วยเตรียมปรึกษาหลายภาษา",
    secondaryCta: "เปรียบเทียบราคา",
    categoryEyebrow: "หมวดหัตถการ",
    categoryTitle: ["หมวดหัตถการ", "ดูได้ในที่เดียว"],
  },
};

const categoryCopy: Record<SupportedLanguage, Record<string, { name: string; examples: string }>> = {
  ko: {
    리프팅: { name: "리프팅", examples: "울쎄라, 써마지, 볼뉴머, 덴서티, 세르프, 리프테라2, 올리지오, 온다리프팅" },
    스킨부스터: { name: "스킨부스터", examples: "리쥬란, 쥬베룩, 리투오, 프로파일로, 쥬브아셀, 물광주사, 힐로웨이브" },
    보톡스: { name: "보톡스", examples: "이마 보톡스, 턱 보톡스, 스킨보톡스, 승모근 보톡스" },
    관리: { name: "관리", examples: "LDM, PDT, 여드름 스케일링, 수액, 크라이오, 고압산소치료" },
    "색소/레이저": { name: "색소/레이저", examples: "피코토닝, 레이저토닝, 혈관레이저, 루비레이저, 울트라클리어, 엔디야그" },
    모공흉터: { name: "모공/흉터", examples: "포텐자, 모피어스8, 울트라펄스, 아그네스, 골드PTT" },
    바디라인: { name: "바디라인", examples: "튠라이너, 지방분해주사, 바디 고주파, 윤곽주사" },
    제모: { name: "제모", examples: "젠틀맥스프로플러스, 클라리티, 아포지엘리트, 소프라노, 남성 수염 제모" },
  },
  en: {
    리프팅: { name: "Lifting", examples: "Ultherapy, Thermage, Volnewmer, Density, Shurink, Liftera 2, Oligio, Onda lifting" },
    스킨부스터: { name: "Skin boosters", examples: "Rejuran, Juvelook, R2O, Profhilo, Juveacell, water-glow injections" },
    보톡스: { name: "Botox", examples: "Forehead, jawline, skin Botox, trapezius Botox" },
    관리: { name: "Care", examples: "LDM, PDT, acne scaling, IV drips, cryo care, hyperbaric oxygen" },
    "색소/레이저": { name: "Pigment/laser", examples: "Pico toning, laser toning, vascular laser, ruby laser, UltraClear, Nd:YAG" },
    모공흉터: { name: "Pores/scars", examples: "Potenza, Morpheus8, UltraPulse, Agnes, Gold PTT" },
    바디라인: { name: "Body contour", examples: "Tune Liner, fat-dissolving injections, body RF, contour injections" },
    제모: { name: "Hair removal", examples: "GentleMax Pro Plus, Clarity, Apogee Elite, Soprano, men's beard removal" },
  },
  zh: {
    리프팅: { name: "提升", examples: "Ultherapy、Thermage、Volnewmer、Density、Shurink、Liftera 2、Oligio、Onda 提升" },
    스킨부스터: { name: "皮肤再生/水光", examples: "丽珠兰、Juvelook、R2O、Profhilo、Juveacell、水光针" },
    보톡스: { name: "肉毒", examples: "额头肉毒、下颌肉毒、皮肤肉毒、斜方肌肉毒" },
    관리: { name: "护理", examples: "LDM、PDT、痘痘清洁、点滴、冷冻护理、高压氧" },
    "색소/레이저": { name: "色素/激光", examples: "Pico toning、激光净肤、血管激光、红宝石激光、UltraClear、Nd:YAG" },
    모공흉터: { name: "毛孔/痘疤", examples: "Potenza、Morpheus8、UltraPulse、Agnes、Gold PTT" },
    바디라인: { name: "身体线条", examples: "Tune Liner、溶脂针、身体射频、轮廓针" },
    제모: { name: "脱毛", examples: "GentleMax Pro Plus、Clarity、Apogee Elite、Soprano、男士胡须脱毛" },
  },
  ja: {
    리프팅: { name: "リフトアップ", examples: "ウルセラ、サーマジ、ボルニューマ、デンシティ、シュリンク、リフテラ2、オリジオ、オンダ" },
    스킨부스터: { name: "スキンブースター", examples: "リジュラン、ジュベルック、R2O、プロファイロ、ジュブアセル、水光注射" },
    보톡스: { name: "ボトックス", examples: "額、あご、スキンボトックス、僧帽筋ボトックス" },
    관리: { name: "ケア", examples: "LDM、PDT、ニキビスケーリング、点滴、クライオ、高圧酸素" },
    "색소/레이저": { name: "色素/レーザー", examples: "ピコトーニング、レーザートーニング、血管レーザー、ルビーレーザー、UltraClear、Nd:YAG" },
    모공흉터: { name: "毛穴/傷跡", examples: "ポテンツァ、モフィウス8、ウルトラパルス、アグネス、Gold PTT" },
    바디라인: { name: "ボディライン", examples: "チューンライナー、脂肪分解注射、ボディRF、輪郭注射" },
    제모: { name: "脱毛", examples: "GentleMax Pro Plus、Clarity、Apogee Elite、Soprano、男性ひげ脱毛" },
  },
  th: {
    리프팅: { name: "ยกกระชับ", examples: "Ultherapy, Thermage, Volnewmer, Density, Shurink, Liftera 2, Oligio, Onda" },
    스킨부스터: { name: "สกินบูสเตอร์", examples: "Rejuran, Juvelook, R2O, Profhilo, Juveacell, ฉีดผิวฉ่ำ" },
    보톡스: { name: "โบท็อกซ์", examples: "หน้าผาก กราม สกินโบท็อกซ์ โบท็อกซ์บ่า" },
    관리: { name: "ดูแลผิว", examples: "LDM, PDT, กดสิว/สเกลลิ่ง, วิตามิน IV, ไครโอ, ออกซิเจนแรงดันสูง" },
    "색소/레이저": { name: "เม็ดสี/เลเซอร์", examples: "Pico toning, laser toning, vascular laser, ruby laser, UltraClear, Nd:YAG" },
    모공흉터: { name: "รูขุมขน/รอยแผล", examples: "Potenza, Morpheus8, UltraPulse, Agnes, Gold PTT" },
    바디라인: { name: "รูปร่าง", examples: "Tune Liner, ฉีดสลายไขมัน, RF ลำตัว, ฉีดปรับกรอบ" },
    제모: { name: "กำจัดขน", examples: "GentleMax Pro Plus, Clarity, Apogee Elite, Soprano, กำจัดหนวดผู้ชาย" },
  },
};

export default function Home() {
  const { language, t } = useLanguage();
  const content = homeContent[language];
  const localizedCategory = categoryCopy[language];
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [authNotice, setAuthNotice] = useState("");

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const syncUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUserEmail(user?.email ?? null);
    };
    void syncUser();
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleKakaoLogin = async () => {
    if (!isSupabaseConfigured) {
      setAuthNotice("현재 로그인 연결을 준비 중입니다. 병원 탐색과 가격표는 로그인 없이 볼 수 있습니다.");
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "kakao",
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setAuthNotice("로그인에 연결하지 못했습니다. 잠시 후 다시 시도해 주세요.");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const ko = language === "ko";
  const loginEnabled = process.env.NEXT_PUBLIC_LOGIN_ENABLED === "true";
  const loginButton = userEmail ? (
    <>
      <Link href="/my" className="ghost-link hidden sm:inline-flex">{t("nav.my")}</Link>
      <button onClick={handleLogout} className="glass-pill rounded-full px-3 py-1.5 text-[12px] font-semibold">{t("nav.logout")}</button>
    </>
  ) : !loginEnabled ? null : (
    <button onClick={handleKakaoLogin} className="rounded-full bg-[var(--brand)] px-4 py-2 text-[12px] font-semibold text-white hover:opacity-90 sm:text-[13px]">{ko ? "로그인" : t("nav.login")}</button>
  );

  const aiItems = [
    { href: "/ai#questions", title: ko ? "상담 질문지" : "AI question sheet", body: ko ? "내 고민과 예산에 맞춰 진료실에서 꼭 물어볼 질문을 정리합니다." : "Personal questions to bring to your clinic consultation." },
    { href: "/ai#review", title: ko ? "가짜 후기 필터" : "Fake-review filter", body: ko ? "후기 글의 협찬·체험단 신호와 사진의 AI·보정 흔적을 점검합니다." : "Spot sponsored text and AI or retouched before/after photos." },
    { href: "/ai#translate", title: ko ? "병원 번역" : "AI clinic interpreter", body: ko ? "증상과 주의사항을 병원 직원에게 바로 보여줄 한국어로 바꿉니다." : "Show clear Korean medical sentences directly to clinic staff." },
  ];

  return (
    <div className="pb-12">
      <SiteHeader right={loginButton} />

      <main>
        {authNotice && <p role="status" className="shell mt-4 rounded-2xl bg-white p-4 text-sm">{authNotice}</p>}

        {/* 1. 진입부: 미니멀 검색 + 3D 리퀴드 글라스 */}
        {ko ? (
          <HomeExplore />
        ) : (
          <section className="shell max-w-[1180px] grid items-center gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:pb-24 lg:pt-20">
            <div>
              <p className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />{content.heroEyebrow}</p>
              <h1 className="type-title balance mt-5" data-display="true">
                {content.heroTitle.map((line, index) => (
                  <span key={line} className={index === content.heroTitle.length - 1 ? "block text-[var(--brand)]" : "block"}>{line}</span>
                ))}
              </h1>
              <p className="mt-6 max-w-[520px] text-[16px] leading-8 text-[var(--color-muted)] sm:text-[17px]">{content.heroBody}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/global" className="action-primary">{t("nav.global")}<Arrow /></Link>
                <Link href="/prices" className="action-secondary">{t("nav.prices")}</Link>
              </div>
              <p className="cta-note"><span>Free</span><span>No sign-up</span><span>No paid rankings</span></p>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-[320px] sm:max-w-[380px]">
              <LiquidGlassPrism className="h-full w-full" />
            </div>
          </section>
        )}

        {/* 2. 화해 글로벌 스타일 숫자 변화 데이터 스토리텔링 */}
        {ko && <DataStorySection />}

        {/* 3. 탱글 AI 도구 (번호 장식·중복 박스 제거 → 직관적 타이포 리스트) */}
        <section className="shell max-w-[1180px] py-20 lg:py-28" aria-labelledby="ai-title">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="eyebrow">TANGLE AI</p>
              <h2 id="ai-title" className="type-section mt-4">
                {ko ? "광고 없이 데이터로 답하는\n탱글 AI" : "Tangle AI, built on ad-free data"}
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-7 text-[var(--color-muted)]">
                {ko
                  ? "탱글의 병원 정보와 공개 시술 가격 데이터만 근거로 상담 준비를 돕습니다. 로그인 없이 무료로 바로 쓸 수 있습니다."
                  : "Ask about Tangle's clinic directory and published prices, prepare consultation questions, or check reviews for advertising signals."}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button type="button" onClick={openTangleChat} className="action-primary">
                  {ko ? "AI 상담 도우미 열기" : "Open Tangle AI"}<Arrow />
                </button>
                <Link href="/ai" className="action-secondary">
                  {ko ? "AI 도구 전체" : "All AI tools"}
                </Link>
              </div>
            </div>

            <div className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)]">
              {aiItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex items-center justify-between gap-6 py-6 transition hover:pl-1.5"
                >
                  <div>
                    <h3 className="text-[18px] font-bold tracking-[-0.025em] text-[var(--color-carbon)] group-hover:text-[var(--brand)]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14.5px] leading-6 text-[var(--color-muted)]">{item.body}</p>
                  </div>
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--hairline)] bg-white text-[var(--brand)] transition group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-white">
                    <Arrow />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 4. 외국인 환자 안내 (불필요한 대형 배너 대신 단정한 다크 글라스 스트립) */}
        <section className="shell max-w-[1180px] pb-16 lg:pb-24" aria-labelledby="global-title">
          <div className="flex flex-col justify-between gap-6 rounded-[30px] bg-[var(--brand)] px-6 py-9 text-white sm:px-10 sm:py-11 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="text-[12px] font-semibold tracking-[0.12em] text-[#f3b3a6]">GLOBAL PATIENTS · EN · 中文 · 日本語 · ไทย</p>
              <h2 id="global-title" className="mt-3 whitespace-pre-line text-[1.6rem] font-bold leading-snug tracking-[-0.03em] sm:text-[2.1rem]">
                {globalGuideCopy.title[language]}
              </h2>
              <p className="mt-3 text-[15px] leading-7 text-white/80">{globalGuideCopy.intro[language]}</p>
            </div>
            <Link href="/global" className="inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-7 text-[15px] font-semibold text-[var(--brand)] transition hover:bg-[#f2f0ea]">
              {t("nav.global")}<Arrow />
            </Link>
          </div>
        </section>

        {/* 비한국어 방문자를 위한 카테고리 색인 */}
        {!ko && (
          <section className="shell max-w-[1180px] pb-16 lg:pb-24" aria-labelledby="price-title">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow">{content.categoryEyebrow}</p>
                <h2 id="price-title" className="type-section mt-3">{content.categoryTitle.join(" ")}</h2>
              </div>
              <Link href="/prices" className="action-secondary !py-3">{content.secondaryCta}</Link>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {treatmentCategories.map((category) => (
                <Link key={category.name} href={`/category/${encodeURIComponent(category.name)}`} className="glass-surface rounded-[20px] p-5 transition hover:border-[var(--brand)]/40">
                  <p className="text-[17px] font-bold">{localizedCategory[displayCategoryName(category.name)]?.name ?? localizedCategory[category.name]?.name ?? displayCategoryName(category.name)}</p>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-5 text-[var(--color-muted)]">{localizedCategory[displayCategoryName(category.name)]?.examples ?? localizedCategory[category.name]?.examples ?? category.examples}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="shell max-w-[1180px]">
          <TangleXDrAidee placement="home" />
        </div>
      </main>
    </div>
  );
}
