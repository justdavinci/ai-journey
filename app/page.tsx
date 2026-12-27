import { Suspense } from "react";

async function GitHubUser() {
  const res = await fetch("https://api.github.com/users/justdavinci");
  const user = await res.json();

  return (
    <>
      <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
      <p>Public repos: {user.public_repos}</p>
    </>
  );
};

export default function Home() {

  return (
    <main className="p-8">
      <Suspense fallback="Loading...">
        <GitHubUser />
      </Suspense>
    </main>
  );
};
