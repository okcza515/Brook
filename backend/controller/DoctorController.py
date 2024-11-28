from flask import jsonify, request
from brook.util.Router import route
from brook.model.Doctor import Doctor
from brook.util.DatabaseUtil import getDBSession
from brook.model.User import User
from brook.controller.UserController import checkPermission
from brook.model.UserRole import ADMIN

from brook.controller.UserController import getUser


def getAllUser(email="", name="", id=""):
    db_session = getDBSession()
    clause = "WHERE role=2"
    parameters = []

    if email:
        clause += " AND LOWER(email) LIKE LOWER(?)"
        parameters.append(f"%{email}%")

    if name:
        clause += (
            " AND (LOWER(firstname) LIKE LOWER(?) OR LOWER(lastname) LIKE LOWER(?))"
        )
        parameters.extend([f"%{name}%", f"%{name}%"])

    if id:
        clause += " AND id = ?"
        parameters.append(id)

    try:
        user_list = db_session.select(User, clause=clause, parameter=parameters)
        return [user.toDict() for user in user_list]
    except Exception as e:
        return []


def getDoctorInfo(user_id=None):
    if not user_id:
        return []

    if isinstance(user_id, (str, int)):
        user_id = [user_id]
    elif not isinstance(user_id, list):
        raise ValueError("Invalid user_id type. Must be a list, string, or integer.")

    db_session = getDBSession()

    placeholders = ", ".join(["?"] * len(user_id))
    clause = f"WHERE userId IN ({placeholders})"

    try:
        user_list = db_session.select(Doctor, clause=clause, parameter=user_id)
        return [user.toDict() for user in user_list]
    except Exception as e:
        print(f"Error fetching doctor info: {e}")
        return []


@route("/doctor", methods=["GET"])
def getAllDoctors():
    email = request.args.get("email", "")
    name = request.args.get("name", "")
    try:
        users = getAllUser(email=email, name=name)
        user_ids = [user["id"] for user in users]

        if not user_ids:
            return jsonify({"isSuccess": True, "data": []}), 200

        doctors = getDoctorInfo(user_id=user_ids)
        combined_data = []
        for doctor in doctors:
            user = next(
                (user for user in users if user["id"] == doctor["userId"]), None
            )
            if user:
                combined_data.append({**user, **doctor})

        return jsonify({"isSuccess": True, "data": combined_data}), 200
    except Exception as e:
        return (
            jsonify(
                {
                    "isSuccess": False,
                    "message": "Error occurred while fetching doctors.",
                }
            ),
            500,
        )


def userRegisterForDoctorRegister(data: dict):
    dbSession = getDBSession()
    user = User().fromDict(data)
    user.validate()
    getUser(email=user.email, shouldExist=False, errorMessage="Email already taken")

    user.hashPassword()
    dbSession.insert(user)
    return user


def doctorRegisterForDoctorRegister(data: dict, userId: str):
    dbSession = getDBSession()
    doctor = Doctor().fromDict({**data, "userId": userId})
    doctor.validate()
    dbSession.insert(doctor)
    return doctor


@route("/doctor/register", methods=["POST"])
def doctorRegister(role=ADMIN):
    try:
        checkPermission(expectedRole=role)
        data = request.get_json()
        user = userRegisterForDoctorRegister(data)
        doctorRegisterForDoctorRegister(data, userId=user.toDict()["id"])

        return (
            jsonify({"isSuccess": True, "message": "Doctor register successful."}),
            200,
        )
    except Exception as e:
        return (
            jsonify(
                {
                    "isSuccess": False,
                    "message": f"Error in register doctor: {str(e)}",
                }
            ),
            400,
        )