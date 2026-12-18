import { MemberShell } from "@/components/membros/MemberShell";
import { listNotices } from "@/lib/membros/comms-store";
import { requireMember } from "@/lib/membros/session";

export default async function MembrosPainelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { name, email } = await requireMember();
  const notices = await listNotices();
  return (
    <MemberShell name={name} email={email} notices={notices}>
      {children}
    </MemberShell>
  );
}
