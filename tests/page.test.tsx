// tests/page.test.tsx
import { render, screen, fireEvent } from "@testing-library/react";
import Home from "../app/page";
import { tarefasIniciais } from "../data/tarefas";

describe("Home", () => {
  it("deve renderizar o título, as tarefas iniciais e o contador corretamente", async () => {
    const ui = await Home();
    render(ui);

    expect(
      screen.getByRole("heading", { name: "Lista de Tarefas" })
    ).toBeInTheDocument();

    tarefasIniciais.forEach((tarefa) => {
      expect(screen.getByText(tarefa.titulo)).toBeInTheDocument();
    });

    expect(screen.getAllByRole("listitem")).toHaveLength(
      tarefasIniciais.length
    );
    expect(
      screen.getByText(`Total de tarefas: ${tarefasIniciais.length}`)
    ).toBeInTheDocument();
  });

  it("deve adicionar uma nova tarefa e atualizar o contador", async () => {
    const ui = await Home();
    render(ui);

    const input = screen.getByLabelText("Nova tarefa");
    const botao = screen.getByRole("button", { name: "Adicionar" });

    fireEvent.change(input, { target: { value: "Escrever README" } });
    fireEvent.click(botao);

    expect(screen.getByText("Escrever README")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(
      tarefasIniciais.length + 1
    );
    expect(
      screen.getByText(`Total de tarefas: ${tarefasIniciais.length + 1}`)
    ).toBeInTheDocument();
    expect(input).toHaveValue("");
  });

  it("não deve adicionar tarefa vazia e deve manter o contador inalterado", async () => {
    const ui = await Home();
    render(ui);

    fireEvent.click(screen.getByRole("button", { name: "Adicionar" }));

    expect(screen.getByRole("alert")).toHaveTextContent(
      "Digite um título para a tarefa."
    );
    expect(screen.getAllByRole("listitem")).toHaveLength(
      tarefasIniciais.length
    );
    expect(
      screen.getByText(`Total de tarefas: ${tarefasIniciais.length}`)
    ).toBeInTheDocument();
  });
});