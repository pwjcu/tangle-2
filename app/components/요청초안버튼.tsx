"use client";

import Link from "next/link";
import { saveConsultationDraft, type ConsultationDraft } from "@/lib/상담초안전달";

export default function RequestDraftLink({
  draft,
  className,
  children,
}: {
  draft: ConsultationDraft;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href="/request"
      onClick={() => saveConsultationDraft(draft)}
      className={className}
    >
      {children}
    </Link>
  );
}
