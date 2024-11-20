import React, { useState, useEffect } from "react";
import Button from "../../reusable/Button";
import Form from "../../reusable/Form";
import { Input } from "../../reusable/Input";

const EditTask = ({ task, onEditTask, onClose }) => {
	const [editedTask, setEditedTask] = useState({ ...task });

	useEffect(() => {
		// ตั้งค่า state ด้วยข้อมูลของงานที่ได้รับจาก props
		setEditedTask({
			...task, // กำหนดค่าของงานที่ต้องการแก้ไข
		});
	}, [task]);

	const handleChange = (e) => {
		const { name, value } = e.target;
		setEditedTask((prevTask) => ({
			...prevTask,
			[name]: value,
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		onEditTask(editedTask); // ส่งข้อมูลที่แก้ไขไปยัง MainContent
		onClose(); // ปิดฟอร์มหลังจากบันทึก
	};

	return (
		<div className="modal-overlay">
			<div className="modal-content">
				<Button className="modal-close-button" onClick={onClose}>
					&times;
				</Button>
				<h2>Edit Task</h2>
				<Form onSubmit={handleSubmit}>
					<label className="edit-form-label">Name</label>
					<Input
						type="text"
						name="name"
						placeholder="Name"
						value={editedTask.name}
						onChange={handleChange}
						className="edit-form-input"
					/>

					<label className="edit-form-label">Description</label>
					<Input
						type="text"
						name="description"
						placeholder="Description"
						value={editedTask.description}
						onChange={handleChange}
						className="edit-form-input"
					/>

					<label className="edit-form-label">Project ID</label>
					<Input
						type="text"
						name="projectID"
						placeholder="Project ID"
						value={editedTask.projectID}
						onChange={handleChange}
						className="edit-form-input"
					/>

					<label className="edit-form-label">Assigned To</label>
					<Input
						type="text"
						name="assignTo"
						placeholder="Assigned To"
						value={editedTask.assignTo}
						onChange={handleChange}
						className="edit-form-input"
					/>

					<label className="edit-form-label">
						Diagnosing Case ID
					</label>
					<Input
						type="text"
						name="diagnosingCaseID"
						placeholder="Diagnosing Case ID"
						value={editedTask.diagnosingCaseID}
						onChange={handleChange}
						className="edit-form-input"
					/>

					<label className="edit-form-label">Priority</label>
					<Input
						type="text"
						name="priority"
						placeholder="Priority"
						value={editedTask.priority}
						onChange={handleChange}
						className="edit-form-input"
					/>

					<label className="edit-form-label">Status</label>
					<Input
						type="text"
						name="status"
						placeholder="Status"
						value={editedTask.status}
						onChange={handleChange}
						className="edit-form-input"
					/>

					<label className="edit-form-label">Created At</label>
					<Input
						type="date"
						name="createdAt"
						value={editedTask.createdAt}
						onChange={handleChange}
						className="edit-form-input"
					/>

					<label className="edit-form-label">Updated At</label>
					<Input
						type="date"
						name="updatedAt"
						value={editedTask.updatedAt}
						onChange={handleChange}
						className="edit-form-input"
					/>

					<label className="edit-form-label">Completed At</label>
					<Input
						type="date"
						name="completedAt"
						value={editedTask.completedAt}
						onChange={handleChange}
						className="edit-form-input"
					/>

					<Button type="submit">Save Changes</Button>
					<Button type="button" onClick={onClose}>
						Cancel
					</Button>
				</Form>
			</div>
		</div>
	);
};

export default EditTask;
