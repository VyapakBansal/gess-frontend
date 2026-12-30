import { PublicFooter } from "@/components/public/footer";
import { PublicNav } from "@/components/public/nav";

/** Public pages stay cached until a Supabase webhook or portal edit revalidates them. */
export const dynamic = "force-static";
export const revalidate = false;

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <PublicNav />
      <main className="flex-1">{children}</main>
      <PublicFooter />
    </>
  );
}
