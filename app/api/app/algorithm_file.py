"""Lê os parâmetros públicos do algoritmo do servidor usando o contrato do Lab."""
from pathlib import Path
from .experiment_config import ExperimentConfig
from .analysis_defaults import API_ROOT, DEFAULT_CONFIG_PATH, read_algorithm_data

def load_algorithm_file(path: str | Path) -> ExperimentConfig:
    """Carrega e valida o contrato completo do JSON, resolvendo caminhos relativos à API."""
    source = Path(path)

    if not source.is_absolute():
        source = API_ROOT / source

    try:
        # utf-8-sig também aceita JSON salvo com BOM por editores do Windows.
        data = read_algorithm_data(source)

        if set(data) != set(ExperimentConfig.model_fields):
            raise ValueError('Arquivo incompleto ou com campos desconhecidos.')

        return ExperimentConfig.model_validate(data)
    except (OSError, UnicodeError, ValueError):
        # Nunca exibe o conteúdo do arquivo, inclusive credenciais coladas por engano.
        raise ValueError("Arquivo ALGORITHM_CONFIG_PATH ausente ou inválido; use o contrato de analysis-config.json.") from None
