/**
 * Arquivo: src/components/Admin/PageHeader.tsx
 * Objetivo: renderiza título, descrição e ação principal das páginas administrativas.
 * Entradas esperadas: título, descrição e opcional de ação no topo da tela.
 */
import type { ReactNode } from "react";
import { CircleHelp } from "lucide-react";
import { openGuidedTour } from "@/domain/navigation/events";

type PageHeaderProps = {
  title: string;
  description: string;
  action?: ReactNode;
};

export default function PageHeader({
  title,
  description,
  action,
}: PageHeaderProps) {
  return (
    <header
      data-tour="page-header"
      className="page-header mb-5 flex flex-wrap items-end justify-between gap-x-4 gap-y-3"
    >
      <div className="min-w-[16rem] flex-1">
        <div className="flex items-center gap-2.5">
          <span className="page-header-bar" aria-hidden />
          <h1 className="min-w-0 break-words text-2xl font-bold tracking-tight text-text-primary">
            {title}
          </h1>
          <button
            type="button"
            onClick={openGuidedTour}
            className="page-header-tour hidden lg:inline-flex"
            aria-label="Abrir tour da tela"
            title="Tour da tela"
          >
            <CircleHelp size={16} />
          </button>
        </div>
        <p className="mt-1 max-w-4xl break-words pl-[14px] text-sm text-text-secondary">
          {description}
        </p>
      </div>
      {action ? (
        <div data-tour="page-header-action" className="flex max-w-full flex-wrap gap-2">
          {action}
        </div>
      ) : null}
    </header>
  );
}
