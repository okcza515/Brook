from brook.controller.TaskHandler import TaskHandler
from brook.util.Router import route


@route("/getAllTasks")
def handleGetAllCase():
    return TaskHandler().getTask()
