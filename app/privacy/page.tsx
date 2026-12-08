import type { Metadata } from "next";
import SiteHeader from "../components/사이트헤더";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description: "탱글이 어떤 개인정보를 왜 받고, 얼마나 보관하며, 누구에게 맡기는지 안내합니다.",
  alternates: { canonical: "/privacy" },
};

const EFFECTIVE = "2026년 12월 8일";

const sections: { title: string; body: (string | string[])[] }[] = [
  {
    title: "1. 수집하는 개인정보 항목 및 이용 목적",
    body: [[
      "검증 병원 신청: 병원명, 대표원장 이름, 전문과목, 병원 주소, 담당자 이름·연락처·이메일, 자기신고 항목 — 자격·서류 확인 및 심사 연락을 위해 수집합니다. 범죄경력회보서는 수집·요구하지 않습니다.",
      "로그인(견적 기능 활성화 시): 이메일 주소 — 본인 확인 및 요청 이력 관리를 위해 수집합니다.",
      "AI 기능(상담 도우미·상담 질문지·후기 점검·병원 번역) 입력 내용: 이용자가 외부 AI 전송에 명시적으로 동의한 경우에만 응답 생성을 위해 OpenAI로 전송하며, 탱글 서버에는 저장하지 않습니다. 동의하지 않아도 탱글 공개 자료 기반 기본 기능을 이용할 수 있습니다.",
      "후기 사진 검사: 사진의 메타데이터는 이용자 기기 내부에서만 분석합니다. 이용자가 별도로 동의한 경우에만 축소된 이미지 1장을 OpenAI로 전송하며 탱글 서버에 저장하지 않습니다.",
      "기기 내 로컬 저장: 저장한 병원 목록·언어 설정·체크리스트는 이용자 기기(브라우저 저장소)에만 보관되며 탱글 서버로 전송되지 않습니다.",
    ]],
  },
  {
    title: "2. 보유·이용 기간 및 파기",
    body: [
      "검증 병원 신청 정보는 심사 완료일로부터 1년간 보관한 뒤 지체 없이 파기합니다. 로그인 계정은 회원 탈퇴 시 즉시 삭제하며, 관계 법령에서 일정 기간 보관을 요구하는 경우 해당 법령에 따릅니다.",
      "전자적 파일은 복구할 수 없는 기술적 방법으로 삭제하고, 출력물은 분쇄하여 파기합니다.",
    ],
  },
  {
    title: "3. 개인정보 처리위탁 및 국외 이전",
    body: [[
      "OpenAI (미국) — AI 답변·번역·사진 분석 처리. 입력 내용과 동의한 이미지는 응답 생성 시 미국 서버로 전송되며, OpenAI 정책에 따라 오남용 모니터링 목적으로 최대 30일 보관 후 삭제됩니다.",
      "Supabase — 로그인 및 검증 병원 신청 데이터베이스 운영.",
      "Vercel (미국) — 웹·앱 서비스 호스팅.",
    ],
    "국외 이전을 원하지 않는 경우 AI 기능 및 사진 AI 분석을 이용하지 않으시면 되며, 그 외 병원 탐색·가격 비교 등 모든 기본 기능은 정상적으로 이용할 수 있습니다.",
    ],
  },
  {
    title: "4. 이용자의 권리 및 행사 방법",
    body: ["이용자는 언제든지 본인 개인정보의 열람, 정정, 삭제, 처리정지를 요청할 수 있습니다. 아래 개인정보 보호책임자에게 연락하시면 지체 없이 조치합니다. 탱글은 만 14세 미만 아동의 개인정보를 수집하지 않습니다."],
  },
  {
    title: "5. 개인정보의 안전성 확보 조치",
    body: ["모든 구간 통신을 HTTPS로 암호화합니다. 신청 데이터베이스는 외부 읽기 접근을 차단하고 권한이 있는 담당자만 열람할 수 있도록 관리합니다. 외부 사이트에서의 무단 API 호출을 차단하고 과도한 요청을 제한합니다."],
  },
  {
    title: "6. 개인정보 보호책임자",
    body: [
      "개인정보 관련 문의, 불만 처리 및 피해 구제 요청은 아래 연락처로 접수해 주세요.",
      ["성명: 전치욱 (대표)", "이메일: hwaranguk@gmail.com", "전화: 010-9169-1137"],
      "개인정보 침해에 대한 신고나 상담은 개인정보침해신고센터(국번 없이 118)를 통해서도 가능합니다.",
    ],
  },
  {
    title: "7. 방침 변경 고지",
    body: [`본 개인정보처리방침의 내용이 변경되는 경우 시행 7일 전부터 이 페이지를 통해 안내합니다. 시행일: ${EFFECTIVE}`],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen pb-28">
      <SiteHeader />
      <article className="shell max-w-3xl pt-10 sm:pt-14">
        <p className="eyebrow mb-5"><span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />탱글</p>
        <h1 className="type-section">개인정보처리방침</h1>
        <p className="mt-4 text-[15px] leading-7 text-[var(--color-muted)]">탱글은 서비스 제공에 꼭 필요한 최소한의 정보만 수집하며, 고지한 목적 외에는 사용하지 않습니다.</p>
        <div className="mt-10 space-y-9">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-[18px] font-bold text-[var(--color-carbon)]">{section.title}</h2>
              {section.body.map((block, index) => Array.isArray(block)
                ? <ul key={index} className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-7 text-[var(--color-muted)]">{block.map((line) => <li key={line}>{line}</li>)}</ul>
                : <p key={index} className="mt-3 text-[15px] leading-7 text-[var(--color-muted)]">{block}</p>)}
            </section>
          ))}
        </div>
      </article>
    </main>
  );
}
