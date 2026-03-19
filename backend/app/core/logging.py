"""
Structured logging configuration using loguru.
"""
import sys
from loguru import logger
from app.core.config import settings


def setup_logging() -> None:
    """Configure loguru for structured logging."""
    # Remove default handler
    logger.remove()

    log_format = (
        "{time:YYYY-MM-DD HH:mm:ss.SSS} | {level: <8} | {name}:{function}:{line} | {message}"
        if settings.LOG_FORMAT == "text"
        else (
            '{{"time": "{time:YYYY-MM-DD HH:mm:ss.SSS}", '
            '"level": "{level}", '
            '"name": "{name}", '
            '"function": "{function}", '
            '"line": {line}, '
            '"message": "{message}"}}'
        )
    )

    logger.add(
        sys.stdout,
        format=log_format,
        level=settings.LOG_LEVEL,
        colorize=(settings.LOG_FORMAT == "text"),
        serialize=(settings.LOG_FORMAT == "json"),
    )

    # File sink for errors
    logger.add(
        "logs/lexscan_errors.log",
        format=log_format,
        level="ERROR",
        rotation="50 MB",
        retention="30 days",
        compression="gz",
    )

    logger.info(
        f"Logging initialized | level={settings.LOG_LEVEL} | format={settings.LOG_FORMAT}"
    )
