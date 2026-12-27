import { Suspense } from "react";
import { GitHubCard } from "./github-card";

async function GitHubUser() {
  const res = await fetch("https://api.github.com/users/justdavinci");
  const user = await res.json();
  await new Promise((resolve) => {
    setTimeout(resolve, 3000);
  });

  return (
    <>
      <GitHubCard user={{ name: user.name, repos: user.public_repos }} />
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
