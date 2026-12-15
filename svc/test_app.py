from app import app


def test_health():
    assert app.test_client().get("/health").get_json() == {"status": "ok"}


def test_config_parses_yaml():
    res = app.test_client().post("/config", data="name: shop\nreplicas: 2\n")
    assert res.get_json() == {"parsed": {"name": "shop", "replicas": 2}}
