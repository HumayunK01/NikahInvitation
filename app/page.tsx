import InvitationShell from "@/components/invitation/InvitationShell";

export default function Home() {
  const whatsappNumber = process.env.WHATSAPP_NUMBER || "";
  return <InvitationShell whatsappNumber={whatsappNumber} />;
}
