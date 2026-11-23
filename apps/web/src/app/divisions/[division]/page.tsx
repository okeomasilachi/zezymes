import { redirect } from "next/navigation";

interface Props {
  params: Promise<{ division: string }>;
}

export default async function DivisionRedirectPage({ params }: Props) {
  const { division } = await params;
  redirect(`/programs/${division}`);
}
