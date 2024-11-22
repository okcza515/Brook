from xerial.PostgresDBSession import PostgresDBSession
from xerial.DBSessionBase import DBSessionBase

import json
import os

def getDBSession() -> DBSessionBase:
	path = 'config/Database.json'
	#path = os.path.join(os.getcwd(), 'config', 'Database.json')
	with open(path) as fd:
		config = json.load(fd)
	session: PostgresDBSession = PostgresDBSession(config)
	return session.init("ModelVersion.json")

