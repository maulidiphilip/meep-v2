import { auth } from "@clerk/nextjs/server";
import { db } from "@/db";
import * as t from "@/db/schema";
import { Page, card } from "@/lib/ui";

export default async function Tutors() {
  await auth.protect();
  const tutors = await db.select().from(t.tutors);
  return (
    <Page title="Tutors">
      <p className="text-stone-600">Ask a parent or guardian before arranging lessons.</p>
      {tutors.map((x) => <div key={x.id} className={card}><h2 className="font-bold">{x.name}</h2><p>{[x.masteredSubject, x.location, x.experience].filter(Boolean).join(" · ")}</p></div>)}
    </Page>
  );
}
