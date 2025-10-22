// app/api/topics/route.js
import { Octokit } from "@octokit/rest";
import { NextResponse } from "next/server";

const octokit = new Octokit({}); // Repositório público

export async function GET(request) {
  // 1. Pegamos os parâmetros da URL.
  const { searchParams } = new URL(request.url);
  const theme_id = searchParams.get("theme_id");

  if (!theme_id) {
    return NextResponse.json(
      { message: "O ID do tema (theme_id) é obrigatório" },
      { status: 400 }
    );
  }

  try {
    // 2. Montamos o caminho no GitHub usando o theme_id
    // Isto é baseado na sua estrutura de arquivos original
    const path = `api/topics/bytheme/${theme_id}.json`;

    const { data: fileContent } = await octokit.repos.getContent({
      owner: "andrea-leite",
      repo: "education-api",
      path: path,
    });

    // 3. Decodificamos e retornamos o JSON (que deve ser uma lista de tópicos)
    const decodedContent = Buffer.from(fileContent.content, "base64").toString(
      "utf-8"
    );
    const topics = JSON.parse(decodedContent);

    return NextResponse.json(topics);
  } catch (error) {
    // 4. Tratamento de erro GRACIOSO:
    // Se o GitHub der 404 (arquivo não encontrado),
    // provavelmente significa que este tema não tem tópicos cadastrados.
    // Em vez de dar um erro 500, retornamos uma lista vazia.
    // Isso facilita muito a vida do nosso front-end!
    if (error.status === 404) {
      return NextResponse.json([]); // Retorna uma lista vazia
    }

    // Se for outro erro, aí sim reportamos
    console.error(error);
    return NextResponse.json(
      { message: "Erro ao buscar os tópicos." },
      { status: 500 }
    );
  }
}
