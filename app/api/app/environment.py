"""Carrega a configuração local sem substituir o ambiente do processo."""
from pathlib import Path
import os
from dotenv import load_dotenv, dotenv_values


def load_environment(project_root: Path) -> None:
    """Carrega os arquivos de ambiente respeitando o processo e exclui chaves herdadas no Lab."""
    # Prioridade: terminal/serviço > .env específico da API > .env geral do projeto.
    # Caminhos explícitos tornam a inicialização independente do diretório de trabalho atual.
    api = project_root / "app" / "api"
    variant = os.getenv("APP_ENV") or dotenv_values(api / ".env").get("APP_ENV") or dotenv_values(project_root / ".env").get("APP_ENV")

    if variant == "lab":
        # O Lab herda a configuração, nunca as credenciais dos provedores.
        for path in (api / ".env.lab", api / ".env", project_root / ".env"):
            for name, value in dotenv_values(path).items():
                if name not in {"TYPESAFE_API_KEY", "MARITACA_API_KEY", "GEMINI_API_KEY"} and value is not None:
                    os.environ.setdefault(name, value)

        return

    load_dotenv(api / ".env", override=False)
    load_dotenv(project_root / ".env", override=False)
