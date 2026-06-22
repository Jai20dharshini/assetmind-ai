import sys
from loguru import logger

def configure_logging():
    logger.remove()
    logger.add(
        sys.stdout,
        format="<green>{time:YYYY-MM-DD HH:mm:ss.SSS}</green> | <level>{level: <8}</level> | <cyan>{name}</cyan>:<cyan>{function}</cyan>:<cyan>{line}</cyan> - <level>{message}</level>",
        level="INFO",
        enqueue=True
    )
    logger.add(
        "logs/assetmind_core.log",
        rotation="100 MB",
        retention="30 days",
        compression="zip",
        level="WARNING",
        enqueue=True
    )