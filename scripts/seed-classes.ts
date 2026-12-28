import postgres from "postgres";

async function main() {
  const sql = postgres(process.env.DATABASE_URL!);
  await sql`insert into classes (id, name) values ('666bbd7b0ddf861bc3606b09', 'Form 3'), ('666bbcfd0ddf861bc3606b04', 'Form 4') on conflict do nothing`;
  console.log("Classes added.");
  await sql.end();
}

main();
