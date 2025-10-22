import Link from "next/link";

async function getTheme(id) {
  try {
    const res = await fetch(`http://localhost:3000/api/themes/${id}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      console.error("Falha ao buscar tema:", res.statusText);
      return null;
    }
    return res.json();
  } catch (error) {
    console.error("Erro no fetch do tema:", error);
    return null;
  }
}
export default async function ThemeDetailPage({ params }) {
  const { id } = params;
  const theme = await getTheme(id);
  if (!theme) {
    return;
    <div>
      <h1>Tema não encontrado</h1>
      <p>Não foi possível carregar o tema</p>
      <Link href="/themes">Voltar para a lista de temas</Link>
    </div>;
  }
  return (
    <div>
      {theme.image && (
        <img
          src={theme.image}
          alt={theme.title}
          style={{
            width: "100%",
            height: "auto",
            maxHeight: "300px",
            objectFit: "cover",
          }}
        />
      )}

      <h1>{theme.title}</h1>
      <p style={{ fontSize: "1.2em" }}>{theme.description}</p>

      <hr style={{ margin: "20px 0" }} />
      <Link href="/themes">← Voltar para todos os temas</Link>
    </div>
  );
}
