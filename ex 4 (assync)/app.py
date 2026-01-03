import asyncio
import time

async def tarefa_assincrona(nome, tempo_espera):
    """Simula uma tarefa assíncrona que espera por um tempo."""
    print(f"[{nome}] Iniciada. Esperando por {tempo_espera} segundos.")
    await asyncio.sleep(tempo_espera) # Pausa a corrotina, mas não o programa
    print(f"[{nome}] Concluída.")
    return f"Resultado de {nome}"

async def main():
    """Função principal que gerencia as tarefas assíncronas."""
    inicio = time.time()

    # Cria e executa tarefas concorrentemente
    tarefa1 = asyncio.create_task(tarefa_assincrona("Tarefa 1", 2))
    tarefa2 = asyncio.create_task(tarefa_assincrona("Tarefa 2", 1))

    # Aguarda a conclusão de ambas as tarefas
    resultado1 = await tarefa1
    resultado2 = await tarefa2
    
    fim = time.time()

    print(f"\n{resultado1}")
    print(f"{resultado2}")
    print(f"Tempo total de execução: {fim - inicio:.2f} segundos")

# Executa a função principal assíncrona
if __name__ == "__main__":
    # A função assíncrona 'main' deve ser executada usando asyncio.run()
    asyncio.run(main())