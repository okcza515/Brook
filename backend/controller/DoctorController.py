from flask import Flask, jsonify, request
from brook.model.User import User
from brook.model.Doctor import Doctor
from brook.util.DatabaseUtil import getDBSession
from brook.util.Router import route
from brook.util.InputValidation import validateInput
from argon2 import PasswordHasher

app = Flask(__name__)
ph = PasswordHasher()


def getAllUser(email="", name=""):
    """
    Fetches all users with role=2 (doctors) and optionally filters based on email or name.
    """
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

    try:
        user_list = db_session.select(User, clause=clause, parameter=parameters)
        return [user.toDict() for user in user_list]
    except Exception as e:
        app.logger.error(f"Error in getAllUser: {str(e)}")
        return []


def getDoctorInfo(user_id=[]):
    """
    Fetches doctor information for the given list of IDs.

    Args:
        user_id (list): A list of doctor IDs to retrieve information for.

    Returns:
        list: A list of dictionaries containing doctor information.
    """
    if not user_id:
        return []

    db_session = getDBSession()

    # Dynamically create placeholders for the parameterized query
    placeholders = ", ".join(["?"] * len(user_id))  # Create `?, ?, ...` for each ID
    clause = f"WHERE userId IN ({placeholders})"

    try:
        user_list = db_session.select(Doctor, clause=clause, parameter=user_id)
        return [user.toDict() for user in user_list]
    except Exception as e:
        app.logger.error(f"Error in getDoctorInfo: {str(e)}")
        return []


@route("/doctor", methods=["GET"])
def getAllDoctors():
    """
    Handles fetching of all doctors, optionally filtered by email or name.
    """
    email = request.args.get("email", "")
    name = request.args.get("name", "")
    try:
        # Fetch users filtered by email and/or name
        users = getAllUser(email=email, name=name)

        # Extract user IDs to fetch associated doctor records
        user_ids = [user["id"] for user in users]  # Assuming `user.toDict()` has "id"

        # If no user IDs are found, return an empty list
        if not user_ids:
            return jsonify({"isSuccess": True, "data": []}), 200

        # Fetch doctor details using the user IDs
        doctors = getDoctorInfo(user_id=user_ids)

        # Join user and doctor data by matching user.id with doctor.userId
        combined_data = []
        for doctor in doctors:
            user = next((user for user in users if user["id"] == doctor["userId"]), None)
            if user:
                combined_data.append({**user, **doctor})

        return jsonify({"isSuccess": True, "data": combined_data}), 200
    except Exception as e:
        app.logger.error(f"Error in getAllDoctors: {str(e)}")
        return jsonify({"isSuccess": False, "message": "Error occurred while fetching doctors."}), 500


def getUserByEmail(email):
    """
    Fetches a user by email from the database.
    """
    db_session = getDBSession()
    try:
        user_list = db_session.select(
            User, clause="WHERE email = ?", parameter=[email], limit=1
        )
        return user_list[0] if user_list else None
    except Exception as e:
        app.logger.error(f"Error in getUserByEmail: {str(e)}")
        return None


def registerUser(data):
    """
    Registers a new user in the system.
    """
    db_session = getDBSession()

    if getUserByEmail(data["email"]):
        return {"isSuccess": False, "message": "Email already taken."}

    try:
        hashed_password = ph.hash(data["password"])
        user = User().fromDict(
            {
                "firstName": data["firstName"],
                "lastName": data["lastName"],
                "email": data["email"],
                "password": hashed_password,
                "role": 2,
            }
        )
        db_session.insert(user)
        db_session.commit()
        return {"isSuccess": True, "message": "Registration successful!", "user": user}
    except Exception as e:
        db_session.rollback()
        app.logger.error(f"Error in registerUser: {str(e)}")
        return {"isSuccess": False, "message": "Registration failed."}


@route("/doctor/register", methods=["POST"])
def doctorRegister():
    """
    Handles the registration of a new doctor.
    """
    data = request.get_json()  

    try:
        db_session = getDBSession()
    except Exception as e:
        return jsonify({"isSuccess": False, "message": f"Fail to access database."}), 400
    
    try:
        user = User().fromDict(data)
        user.validate()
        
        doctor = Doctor().fromDict(data)
        doctor.validate()
    except Exception as e:
        return jsonify({"isSuccess": False, "message": f"Validation Fail: {e}"}), 400   

    try:
        # db_session.insert(user)
        
        userDict = user.toDict()
        doctorDict = doctor.toDict()
        doctorDict["userId"] = userDict["id"]
        
        doctor = Doctor().fromDict(doctorDict)
        doctor.validate()
        
        # db_session.insert()
        return jsonify(doctor.toDict()), 201
    except Exception as e:
        app.logger.error(f"Error in doctorRegister: {str(e)}")
        return jsonify({"isSuccess": False, "message": "Doctor registration failed!"}), 400
    
    return jsonify({"isSuccess": False, "message": "Doctor registration: internal error"}), 500

@route("/doctor/edit", methods=["PATCH"])
def doctorEdit():
    """
    Updates the details of an existing doctor.
    """
    data = request.get_json()
    db_session = getDBSession()

    try:
        doctor_id = validateInput(data, "doctorId", int)
        doctor = db_session.select(Doctor, clause="WHERE id = ?", parameter=[doctor_id], limit=1)

        if not doctor:
            return jsonify({"isSuccess": False, "message": "Doctor not found."}), 404

        # Update User fields
        updated_user_data = {}
        if "firstName" in data:
            updated_user_data["firstName"] = validateInput(data, "firstName", str)
        if "lastName" in data:
            updated_user_data["lastName"] = validateInput(data, "lastName", str)
        if "email" in data:
            updated_user_data["email"] = validateInput(data, "email", str)
        if "password" in data:
            updated_user_data["password"] = ph.hash(validateInput(data, "password", str))

        if updated_user_data:
            db_session.update(
                User, updated_user_data, clause="WHERE id = ?", parameter=[doctor[0].userId]
            )

        # Update Doctor fields
        if "medicalLicense" in data:
            doctor[0].medicalLicense = validateInput(data, "medicalLicense", str)
        if "hospital" in data:
            doctor[0].hospital = validateInput(data, "hospital", str)

        db_session.update(
            Doctor, doctor[0].toDict(), clause="WHERE id = ?", parameter=[doctor_id]
        )

        db_session.commit()
        return jsonify({"isSuccess": True, "message": "Doctor details updated successfully!"}), 200
    except Exception as e:
        db_session.rollback()
        app.logger.error(f"Error in doctorEdit: {str(e)}")
        return jsonify({"isSuccess": False, "message": "Doctor update failed."}), 500

@route("/doctor/delete", methods=["DELETE"])
def doctorDelete():
    """
    Delete the doctor and associated user information.
    """
    data = request.get_json()
    db_session = getDBSession()

    try:
        db_session.begin()  # Start transaction
        
        doctor_id = validateInput(data, "doctorId", int)
        doctor = db_session.select(Doctor, clause="WHERE id = ?", parameter=[doctor_id], limit=1)

        if not doctor:
            return jsonify({"isSuccess": False, "message": "Doctor not found."}), 404

        # Get user ID before deleting doctor
        user_id = doctor[0].userId

        # Delete doctor record first (due to foreign key constraint)
        db_session.delete(Doctor, clause="WHERE id = ?", parameter=[doctor_id])

        # Delete associated user record
        db_session.delete(User, clause="WHERE id = ?", parameter=[user_id])

        db_session.commit()
        return jsonify({"isSuccess": True, "message": "Doctor deleted successfully!"}), 200
    except Exception as e:
        db_session.rollback()
        app.logger.error(f"Error in doctorDelete: {str(e)}")
        return jsonify({"isSuccess": False, "message": "Failed to delete doctor."}), 500