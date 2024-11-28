from flask import Flask, jsonify, request
from brook.models.Patient import Patient
from brook.models.DiagnosingCase import DiagnosingCase
from brook.models.Phase import Phase
from brook.models.Task import Task
from brook.util.DatabaseUtil import getDBSession

@app.route('/generate-report/<case_id>', methods=['GET'])
def generate_report(case_id):
    try:
        # Retrieve case, patient, phases, and tasks from the database
        case = db_session.query(Case).filter(Case.id == case_id).first()
        if not case:
            return jsonify({"error": "Case not found"}), 404
        
        patient = db_session.query(Patient).filter(Patient.id == case.patient_id).first()
        phases = db_session.query(Phase).filter(Phase.case_id == case.id).all()
        tasks = db_session.query(Task).filter(Task.case_id == case.id).all()

        if not patient or not phases or not tasks:
            return jsonify({"error": "Incomplete case data"}), 400

        # Create a report object
        report = {
            "case": {
                "id": case.id,
                "description": case.description,
                "status": case.status,
            },
            "patient": {
                "name": patient.name,
                "dob": patient.dob,
                "contact": patient.contact,
            },
            "phases": [{"phase_id": phase.id, "name": phase.name} for phase in phases],
            "tasks": [{"task_id": task.id, "task_name": task.name} for task in tasks],
        }

        # Generate a link for the report (this could be adjusted based on your needs)
        report_link = f"/reports/{case.id}/download"

        # Return the report link and data
        return jsonify({
            "report_link": report_link,
            "report_data": report
        })