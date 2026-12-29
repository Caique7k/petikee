import type { ReactNode } from "react";
import { getWhatsAppUrl, type WhatsAppMessageKind } from "@/lib/petikee-config";

type WhatsAppLinkProps = {
  children: ReactNode;
  className: string;
  kind?: WhatsAppMessageKind;
};

export function WhatsAppLink({ children, className, kind = "general" }: WhatsAppLinkProps) {
  const url = getWhatsAppUrl(kind);

  if (!url) {
    return (
      <span
        aria-disabled="true"
        className={`${className} is-disabled`}
        title="Contato aguardando confirmação da Petikee."
      >
        {children}
      </span>
    );
  }

  return (
    <a className={className} href={url} rel="noreferrer" target="_blank">
      {children}
    </a>
  );
}
