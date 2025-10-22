import { Octokit } from "@octokit/rest";
import { NextResponse } from "next/server";

export async function GET(request) {
  const octokit = new Octokit({
    // auth: process.env.GITHUB_TOKEN,
  });

  try {
    // Busca o conteúdo do arquivo index.json da pasta themes
    const { data: fileContent } = await octokit.repos.getContent({
      owner: process.env.GITHUB_REPO_OWNER,
      repo: process.env.GITHUB_REPO_NAME,
      path: "api/themes/index.json", // Caminho exato no seu repo de conteúdo
    });

    // O conteúdo vem em base64, então precisamos decodificar
    const decodedContent = Buffer.from(fileContent.content, "base64").toString(
      "utf-8"
    );
    const themes = JSON.parse(decodedContent);

    // Retorna os dados usando a nova API do App Router
    return NextResponse.json(themes);
  } catch (error) {
    console.error(error);
    // Retorna um erro
    return NextResponse.json(
      { message: "Erro ao buscar os temas." },
      { status: 500 }
    );
  }
}
