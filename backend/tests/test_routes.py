from unittest.mock import MagicMock, patch

import pytest
from fastapi import HTTPException

from app.main import app
from app.routes import health_check, home


def test_home_route_returns_project_status():
    assert home() == {
        "project": "SHADOW",
        "message": "SHADOW Backend API",
        "status": "success",
    }


def test_health_check_returns_healthy_when_database_responds():
    connection = MagicMock()
    connection.__enter__.return_value = connection
    with patch("app.routes.engine.connect", return_value=connection):
        result = health_check()

    connection.execute.assert_called_once()
    assert result["status"] == "healthy"
    assert result["database"] == "connected"


def test_health_check_returns_503_when_database_is_unavailable():
    from sqlalchemy.exc import OperationalError

    with patch("app.routes.engine.connect", side_effect=OperationalError("SELECT 1", {}, Exception("offline"))):
        with pytest.raises(HTTPException) as error:
            health_check()

    assert error.value.status_code == 503
    assert error.value.detail == {"status": "unhealthy", "database": "unavailable"}
