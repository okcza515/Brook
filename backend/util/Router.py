from importlib import import_module
from flask import Flask

import os

ROUTED = {}

def route(path: str, methods=['GET']):
    def decorate(callable):
        if path not in ROUTED:
            ROUTED[path] = (path, methods, callable)
        return callable
    return decorate

def loadController(app: Flask):
    module = import_module('brook.controller')
    modulePath = module.__path__[0]
    for i in os.listdir(modulePath):
        if i[-3:] != '.py': continue
        import_module(f'brook.controller.{i[:-3]}')
    for route, methods, callee in ROUTED.values():
        app.route(route, methods=methods)(callee)
