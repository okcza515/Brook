import React from "react";
import "../asset/styles/List.css";
import { Label } from "../../reusable/Label";
import { Input } from "../../reusable/Input";

const List = ({
	list,
	listIndex,
	subtaskIndex,
	taskIndex,
	tasks,
	setTasks,
}) => {
	const toggleListCompletion = () => {
		const updatedTasks = [...tasks];
		const targetList =
			updatedTasks[taskIndex].subtasks[subtaskIndex].lists[listIndex];
		targetList.completed = !targetList.completed;
		setTasks(updatedTasks);
	};

	const toggleListDetail = () => {
		const updatedTasks = [...tasks];
		const targetList =
			updatedTasks[taskIndex].subtasks[subtaskIndex].lists[listIndex];
		targetList.showDetail = !targetList.showDetail;
		setTasks(updatedTasks);
	};

	return (
		<li className="list-item">
			<div className="list-header">
				<Input
					type="checkbox"
					checked={list.completed}
					onChange={toggleListCompletion}
					className="list-checkbox"
				/>
				<span
					className={`list-title ${
						list.completed ? "completed" : ""
					}`}
					onClick={toggleListDetail}
				>
					{list.title}
				</span>
			</div>

			{list.showDetail && (
				<div className="list-detail">
					<p>{list.detail}</p>
				</div>
			)}
		</li>
	);
};

export default List;
