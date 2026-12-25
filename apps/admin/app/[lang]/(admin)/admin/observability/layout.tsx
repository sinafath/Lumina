import { Suspense, type ReactNode } from "react";
import { notFound } from "next/navigation";
import { requireAdminSession } from "@/database/lib/sessions/admin-session";
import { getCurrentDictionary, hasLocale } from "@/ui/lib/i18n/dictionaries";
import { H1 } from "@/ui/components/Titles";
import { ParagraphGray } from "@/ui/components/Paragraphs";
import AdminNav from "@/ui/components/observability/AdminNav";
import { AdminShellSkeleton } from "@/ui/components/observability/AdminSkeleton";

type AdminLayoutProps = {
  children: ReactNode;
  params: Promise<{ lang: string }>;
};

async function AdminArea({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!hasLocale(lang)) {
    notFound();
  }

  await requireAdminSession();

  const {
    dictionary: { admin },
  } = await getCurrentDictionary();

  return (
    <div className="mx-auto my-4 flex w-full max-w-7xl flex-col gap-4">
      <header className="border border-gray-400 bg-gray-900 p-4">
        <H1>{admin.title}</H1>
        <ParagraphGray>{admin.description}</ParagraphGray>
      </header>
      <div className="flex flex-col gap-4 lg:flex-row">
        <aside className="h-fit border border-gray-400 bg-gray-900 p-3 lg:w-56 lg:shrink-0">
          <AdminNav lang={lang} />
        </aside>
        <main className="flex min-w-0 flex-1 flex-col gap-4">
          {children}
        </main>
      </div>
    </div>
  );
}

function AdminObservabilityLayout({ children, params }: AdminLayoutProps) {
  return (
    <Suspense fallback={<AdminShellSkeleton />}>
      <AdminArea params={params}>{children}</AdminArea>
    </Suspense>
  );
}

export default AdminObservabilityLayout;
