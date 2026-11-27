import AuditClient from "../../components/AuditClient";

export default async function AuditPage({ searchParams }) {
  const params = await searchParams;
  const url = typeof params?.url === "string" ? params.url : "";
  const strategy = params?.strategy === "desktop" ? "desktop" : "mobile";
  return <AuditClient initialUrl={url} initialStrategy={strategy}/>;
}
