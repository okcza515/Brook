from flask import Flask
from flask_cors import CORS
from brook.util.Router import loadController

app = Flask(__name__)
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_TYPE"] = "filesystem"
CORS(app)
loadController(app)
