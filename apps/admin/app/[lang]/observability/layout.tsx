import { type ReactNode } from "react";
import { getCurrentDictionary, hasLocale } from "@/shared/i18n/dictionaries";
import { H1 } from "@/ui/components/Titles";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import AdminNav from "@/admin/ui/features/observability/AdminNav";

type AdminLayoutProps = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

async function AdminObservabilityLayout({ children, params }: AdminLayoutProps) {

  const {
    dictionary: { admin },locale
  } = await getCurrentDictionary();

  return (
    <div className="mx-auto my-4 flex w-full max-w-7xl flex-col gap-4">
      <header className="border border-gray-400 bg-gray-900 p-4">
        <H1>{admin.title}</H1>
        <ParagraphGray>{admin.description}</ParagraphGray>
      </header>
      <div className="flex flex-col gap-4 lg:flex-row">
        <aside className="h-fit border border-gray-400 bg-gray-900 p-3 lg:w-56 lg:shrink-0">
          <AdminNav lang={locale} />
        </aside>
        <main className="flex min-w-0 flex-1 flex-col gap-4">
          {children}
        </main>
      </div>
    </div>
  );
}

export default AdminObservabilityLayout;
