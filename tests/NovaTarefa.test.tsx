import { NovaTarefa } from "@/components/NovaTarefa";
import { fireEvent, render, screen } from "@testing-library/react";


describe("Nova tarefa", () => {
    it("deve renderizar o input, o botão e iniciar sem mensagem de erro", () => {
        const onAdicionar = jest.fn()
        render(<NovaTarefa onAdicionar={onAdicionar} />)

        expect(screen.getByLabelText("Nova tarefa")).toBeInTheDocument()
        expect(
            screen.getByRole("button", { name: "Adicionar" })
        ).toBeInTheDocument()
        expect(screen.queryByRole("alert")).not.toBeInTheDocument()
    })

    it("deve exibir erro e não chamar onAdicionar ao enviar o campo vazio", () => {
        const onAdicionar = jest.fn()
        render(<NovaTarefa onAdicionar={onAdicionar} />)

        fireEvent.click(screen.getByRole("button", { name: "Adicionar" }))

        expect(screen.getByRole("alert")).toHaveTextContent(
            "Digite um título para a tarefa"
        )
        expect(onAdicionar).not.toHaveBeenCalled()
    })

    it("deve exibir o erro e não chamar onAdicionar ao enviar apenas espaços", () => {
        const onAdicionar = jest.fn()
        render(<NovaTarefa onAdicionar={onAdicionar} />)

        const input = screen.getByLabelText("Nova tarefa")
        fireEvent.change(input, { target: { value: "  " } })
        fireEvent.click(screen.getByRole("button", { name: "Adicionar" }))

        expect(screen.getByRole("alert")).toHaveTextContent(
            "Digite um título para a tarefa"
        )

        expect(onAdicionar).not.toHaveBeenCalled()
    })

    it("deve limpar a mensagem de erro assim que o usuário voltar a digitar", () => {
        const onAdicionar = jest.fn();
        render(<NovaTarefa onAdicionar={onAdicionar} />);

        const input = screen.getByLabelText("Nova tarefa");
        fireEvent.click(screen.getByRole("button", { name: "Adicionar" }));
        expect(screen.getByRole("alert")).toBeInTheDocument();

        fireEvent.change(input, { target: { value: "E" } });
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

    it("deve chamar onAdicionar com o texto sem espaços nas pontas e limpar o input", () => {
        const onAdicionar = jest.fn();
        render(<NovaTarefa onAdicionar={onAdicionar} />);

        const input = screen.getByLabelText("Nova tarefa");
        fireEvent.change(input, { target: { value: "  Estudar Jest  " } });
        fireEvent.click(screen.getByRole("button", { name: "Adicionar" }));

        expect(onAdicionar).toHaveBeenCalledTimes(1);
        expect(onAdicionar).toHaveBeenCalledWith("Estudar Jest");
        expect(input).toHaveValue("");
        expect(screen.queryByRole("alert")).not.toBeInTheDocument();
    });

})
