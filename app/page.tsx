"use client";

import Link from "next/link";
import { openTangleChat } from "./components/AI열기";
import Image from "next/image";
import SiteHeader from "./components/사이트헤더";
import TangleXDrAidee from "./components/탱글x닥터에이디";
import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "../lib/supabaseClient";
import type { SupportedLanguage } from "../lib/i18n";
import { displayCategoryName, treatmentCategories } from "../lib/siteContent";
import HomeExplore from "./components/홈탐색";
import { globalGuideCopy } from "../lib/글로벌가이드";
import { useLanguage } from "./components/LanguageProvider";

import Arrow from "./components/화살표";
import { departments } from "../lib/진료분류";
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
    heroTitle: ["병원 가기 전,", "탱글에서 먼저", "확인하세요"],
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
      setAuthNotice("현재 로그인 연결을 준비 중입니다. 추천 목록과 가격표는 로그인 없이 볼 수 있어요.");
      return;
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "kakao",
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (error) {
      setAuthNotice("로그인에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.");
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  const ko = language === "ko";
  // 견적 기능을 켜기 전까지는 로그인 버튼을 숨깁니다(앱스토어: 쓸 곳 없는 로그인·애플 로그인·계정 삭제 요건).
  const loginEnabled = process.env.NEXT_PUBLIC_LOGIN_ENABLED === "true";
  const loginButton = userEmail ? (
    <>
      <Link href="/my" className="ghost-link hidden sm:inline-flex">{t("nav.my")}</Link>
      <button onClick={handleLogout} className="rounded-full border border-[var(--color-silver-mist)] bg-white px-3 py-1.5 text-[12px] font-semibold">{t("nav.logout")}</button>
    </>
  ) : !loginEnabled ? null : (
    <button onClick={handleKakaoLogin} className="rounded-full bg-[var(--brand)] px-4 py-2 text-[12px] font-semibold text-white hover:opacity-90 sm:text-[13px]">{ko ? "로그인" : t("nav.login")}</button>
  );

  return (
    <div className="pb-12">
      <SiteHeader right={loginButton} />

      <main>
        {authNotice && <p role="status" className="shell mt-4 rounded-2xl bg-white p-4 text-sm">{authNotice}</p>}

        {ko ? <HomeExplore /> : (
        <section className="shell grid items-center gap-10 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:pb-24 lg:pt-20">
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

          <div className="mx-auto w-full max-w-[440px] lg:max-w-[560px]">
            <div className="overflow-hidden rounded-[28px] bg-[var(--sand)]">
              <Image src="/images/hero-main.webp" alt="" width={1086} height={1303} priority quality={85} sizes="(min-width: 1024px) 560px, (min-width: 480px) 440px, 100vw" className="aspect-[5/6] h-auto w-full object-cover object-[50%_25%]" />
            </div>
          </div>
        </section>

        )}

        {ko && (
          <section className="bg-white py-16 lg:py-24" aria-labelledby="how-title">
            <div className="shell grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
              <div className="mx-auto w-full max-w-[560px] overflow-hidden rounded-[28px] lg:max-w-none">
                <Image src="/images/story.webp" alt="" width={1086} height={1303} quality={85} sizes="(min-width: 1024px) 520px, (min-width: 600px) 560px, 100vw" className="aspect-[4/3] h-auto w-full object-cover object-[50%_22%] lg:aspect-[5/6]" />
              </div>
              <div>
                <p className="eyebrow">탱글의 정보 기준</p>
                <h2 id="how-title" className="type-section mt-3">광고 없이 선별한<br />병원 정보와 상담 기준</h2>
                <p className="mt-6 max-w-lg text-[15px] leading-7 text-[var(--color-muted)]">
                  광고비나 협찬 없이 정리한 분야별 병원 정보와 상담 체크포인트를 한곳에서 확인하세요. 관심 있는 항목을 저장해 두고, 방문 전 진료 조건을 꼼꼼히 비교할 수 있습니다.
                </p>
              </div>
            </div>
          </section>
        )}

        {ko && (
          <section className="shell pb-16 lg:pb-24" aria-labelledby="verified-band-title">
            <Link href="/verified" className="group flex flex-col gap-6 rounded-[28px] border border-[var(--color-silver-mist)] bg-white p-6 transition hover:shadow-[0_14px_40px_rgba(23,58,49,0.08)] sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <div>
                <p className="eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />검증 병원</p>
                <h2 id="verified-band-title" className="type-section mt-3">자격과 이력을 서류로 확인한 원장님</h2>
                <p className="mt-3 max-w-[620px] text-[15px] leading-7 text-[var(--color-muted)]">의사면허·의대 학위·범죄 경력·의료사고·행정처분·수술실 CCTV까지 8가지 기준을 서류로 확인합니다. 광고비로는 등록할 수 없습니다.</p>
              </div>
              <span className="action-primary shrink-0">검증 기준 보기<Arrow /></span>
            </Link>
          </section>
        )}

        <section className="shell pb-16 lg:pb-24" aria-labelledby="ai-title">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow"><span className="rounded-md bg-[var(--accent)] px-1.5 py-0.5 text-[10px] font-bold text-white">AI</span>TANGLE AI</p>
              <h2 id="ai-title" className="type-section mt-3">{ko ? "광고 없이 데이터로 답하는 탱글 AI" : "Tangle AI, built on ad-free data"}</h2>
              <p className="mt-3 max-w-[620px] text-[15px] leading-7 text-[var(--color-muted)]">{ko ? "탱글의 병원 정보와 공개 시술 가격 데이터를 바탕으로 상담 질문지 작성, 후기 점검, 병원 번역을 도와드립니다." : "Ask about Tangle's clinic directory and published prices, prepare consultation questions, or check reviews for advertising signals."}</p>
            </div>
            <Link href="/ai" className="text-[14px] font-semibold text-[var(--brand)] underline-offset-4 hover:underline">{ko ? "AI 도구 전체 →" : "All AI tools →"}</Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <button type="button" onClick={openTangleChat} className="rounded-[22px] bg-[var(--brand)] p-5 text-left text-white hover:opacity-95">
              <p className="text-[12px] font-bold text-white/70">01</p>
              <p className="mt-2 text-[17px] font-bold">{ko ? "AI 상담 도우미" : "AI consultation guide"}</p>
              <p className="mt-2 text-[14px] leading-6 text-white/80">{ko ? "고민을 적으면 추천 병원·가격으로 정리해요." : "Ask about clinics and prices in your language."}</p>
            </button>
            {[
              ["02", "/ai#questions", ko ? "AI 상담 질문지" : "AI question sheet", ko ? "내 상황에 맞는 상담 질문을 만들어요." : "Questions to bring to your consultation."],
              ["03", "/ai#review", ko ? "AI 가짜 후기 필터" : "Fake-review filter", ko ? "후기의 광고 표현과 사진의 편집 흔적을 살펴요." : "Spot sponsored text and AI or retouched photos."],
              ["04", "/ai#translate", ko ? "AI 병원 번역" : "AI clinic interpreter", ko ? "외국인 환자가 직원과 바로 대화해요." : "Show Korean sentences to clinic staff."],
            ].map(([num, href, title, body]) => (
              <Link key={href} href={href} className="rounded-[22px] border border-[var(--color-silver-mist)] bg-white p-5 hover:shadow-[0_10px_30px_rgba(23,58,49,0.08)]">
                <p className="text-[12px] font-bold text-[var(--accent)]">{num}</p>
                <p className="mt-2 text-[17px] font-bold text-[var(--color-carbon)]">{title}</p>
                <p className="mt-2 text-[14px] leading-6 text-[var(--color-muted)]">{body}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={ko ? "bg-[var(--brand)] py-16 text-white lg:py-20" : "shell pb-16"} aria-labelledby="global-title">
          <div className={ko ? "shell grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]" : "grid items-center gap-10 overflow-hidden rounded-[28px] bg-[var(--brand)] p-6 text-white sm:p-10 lg:grid-cols-[1.1fr_0.9fr]"}>
            <div>
              <p className="text-[13px] font-semibold tracking-[0.06em] text-[#f3b3a6]">GLOBAL PATIENTS</p>
              <h2 id="global-title" className="mt-3 whitespace-pre-line text-[1.9rem] font-bold leading-tight sm:text-[2.4rem]">{globalGuideCopy.title[language]}</h2>
              <p className="mt-5 max-w-[520px] text-[15px] leading-7 text-white/80">{globalGuideCopy.intro[language]}</p>
              <Link href="/global" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-[var(--brand)] hover:opacity-90">{t("nav.global")} →</Link>
            </div>
            <div className="mx-auto w-full max-w-[560px] overflow-hidden rounded-[24px] lg:max-w-none">
              <Image src="/images/국제진료센터-방문준비.webp" alt="" width={1440} height={1080} quality={85} sizes="(min-width: 1024px) 520px, (min-width: 600px) 560px, 100vw" className="aspect-[4/3] h-auto w-full object-cover" />
            </div>
          </div>
        </section>

        <section className="shell py-16 lg:py-24" aria-labelledby="price-title">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{content.categoryEyebrow === "category index" ? (ko ? "시술 가격" : "Price index") : content.categoryEyebrow}</p>
              <h2 id="price-title" className="type-section mt-3">{ko ? "상담 전에, 가격부터" : content.categoryTitle.join(" ")}</h2>
              {ko && <p className="mt-3 max-w-xl text-[15px] leading-7 text-[var(--color-muted)]">서울 병원의 공개 가격을 샷 수·용량·회차별로 비교하세요. 일반가와 이벤트가를 함께 확인할 수 있어요.</p>}
            </div>
            <Link href="/prices" className="action-secondary !py-3">{content.secondaryCta}</Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {ko ? departments.map((dept) => (
              <div key={dept.id} className="col-span-2 flex flex-col rounded-[20px] border border-[var(--color-silver-mist)] bg-white p-5 sm:col-span-1">
                <Link href={`/prices?dept=${dept.id}`} className="flex items-center justify-between gap-2 text-[18px] font-bold text-[var(--color-carbon)] hover:text-[var(--brand)]">
                  {dept.label}<Arrow />
                </Link>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {dept.subs.map((subName) => (
                    <Link key={subName} href={`/prices?dept=${dept.id}&sub=${encodeURIComponent(subName)}`} className="rounded-full bg-[var(--cream)] px-3 py-1.5 text-[13px] font-medium text-[#4d5c52] hover:bg-[var(--brand-soft)] hover:text-[var(--brand)]">{subName}</Link>
                  ))}
                </div>
              </div>
            )) : treatmentCategories.map((category) => (
              <Link key={category.name} href={`/category/${encodeURIComponent(category.name)}`} className="rounded-[18px] border border-[var(--color-silver-mist)] bg-white p-5 hover:border-[var(--brand)]">
                <p className="text-[17px] font-bold">{localizedCategory[displayCategoryName(category.name)]?.name ?? localizedCategory[category.name]?.name ?? displayCategoryName(category.name)}</p>
                <p className="mt-2 line-clamp-2 text-[13px] leading-5 text-[var(--color-muted)]">{localizedCategory[displayCategoryName(category.name)]?.examples ?? localizedCategory[category.name]?.examples ?? category.examples}</p>
              </Link>
            ))}
          </div>
        </section>

        <div className="shell">
          <TangleXDrAidee placement="home" />
        </div>
      </main>
    </div>
  );
}
