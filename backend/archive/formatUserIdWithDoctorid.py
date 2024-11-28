def format_data(doctors_and_techs, doctors_from_db):
    result = {"data": {"doctors": [], "technicians": []}}

    doctor_map = [] 
    for d in doctors_from_db:
        format_doc ={d["userId"]: d["id"] }
        doctor_map.append(format_doc)

    for person in doctors_and_techs:
        del person["password"]  
        matching_doc = next((d for d in doctor_map if person["id"] in d), None)
        if matching_doc:
            person["id"] = matching_doc[person["id"]]  # Update the ID
    
    for person in doctors_and_techs:
        if person["role"] == 2: 
            doctor_with_id = {
                "id": person["id"], 
                "firstName": person["firstName"],
                "lastName": person["lastName"]
            }
            result["data"]["doctors"].append(doctor_with_id)
        elif person["role"] == 1: 
            result["data"]["technicians"].append({
                "id": person["id"],
                "firstName": person["firstName"],
                "lastName": person["lastName"]
            })
 
    return result
