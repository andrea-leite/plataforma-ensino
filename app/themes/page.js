import Link from "next/link";

async function getThemes() {
  try {
    const res = await fetch("http://localhost:3000/api/themes", {
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("Falha ao buscar temas na API interna:", error);
      return null;
    }
    return res.json();
  } catch (error) {
    console.error("Erro no fetch dos temas:", error);
    return null;
  }
}

export default async function ThemesPages() {
  const themes = await getThemes();
  return (
    <div>
      <h1>Temas</h1>
      {!themes || themes.length === 0 ? (
        <p>Nenhum tema encontrado.</p>
      ) : (
        <ul>
          {themes.map((theme) => (
            <li key={theme.id} style={{ marginBottom: "15px" }}>
              <Link
                href={`/themes/${theme.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                <strong style={{ fontSize: "1.2em" }}>{theme.title}</strong>
                <p>{theme.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
