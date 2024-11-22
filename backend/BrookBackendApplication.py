from flask import Flask
from flask_cors import CORS
from brook.util.Router import loadController
from brook.util.ConfigUtil import Config
from flask_session import Session
from brook.util.FileConfig import FileConfig

app = Flask(__name__)

app.config.from_object(Config)
app.config.from_object(FileConfig)
Session(app)
CORS(app, supports_credentials=True)
loadController(app)
