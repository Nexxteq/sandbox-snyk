import requests


def fetch(url):
    # requests 2.19.1 carries known advisories (planted).
    return requests.get(url, timeout=5).text
