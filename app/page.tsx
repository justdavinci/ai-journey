export default async function Home() {
  const res = await fetch("https://api.github.com/users/justdavinci");
  const user = await res.json();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
      <p>Public repos: {user.public_repos}</p>
    </main>
  );
}
