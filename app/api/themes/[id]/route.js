// app/api/themes/[id]/route.js
import { Octokit } from "@octokit/rest";
import { NextResponse } from "next/server";

const octokit = new Octokit({});

export async function GET(request, { params }) {
  const { id } = params;

  if (!id) {
    return NextResponse.json(
      { message: "ID do tema não fornecido" },
      { status: 400 }
    );
  }

  try {
    const { data: fileContent } = await octokit.repos.getContent({
      owner: "andrea-leite",
      repo: "education-api",
      path: `api/themes/${id}.json`,
    });

    const decodedContent = Buffer.from(fileContent.content, "base64").toString(
      "utf-8"
    );
    const theme = JSON.parse(decodedContent);

    return NextResponse.json(theme);
  } catch (error) {
    console.error(error);

    if (error.status === 404) {
      return NextResponse.json(
        { message: "Tema não encontrado" },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { message: "Erro ao buscar o tema." },
      { status: 500 }
    );
  }
}
