import pickle
import subprocess

import yaml
from flask import Flask, jsonify, request

app = Flask(__name__)


@app.get("/health")
def health():
    return jsonify(status="ok")


# PLANTED: yaml.load without a Loader. Unsafe on PyYAML 5.3.1, and a TypeError on PyYAML 6
# (the CI-failure scenario: a plain version bump breaks this call).
@app.post("/config")
def config():
    parsed = yaml.load(request.get_data(as_text=True))
    return jsonify(parsed=parsed)


# PLANTED: command injection (shell=True with user input).
@app.post("/run")
def run():
    cmd = request.get_json(silent=True) or {}
    out = subprocess.check_output("echo " + str(cmd.get("arg", "")), shell=True)
    return jsonify(output=out.decode().strip())


# PLANTED: insecure deserialization.
@app.post("/load")
def load():
    obj = pickle.loads(request.get_data())
    return jsonify(type=type(obj).__name__)
