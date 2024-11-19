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
			<span className="list-title" onClick={toggleListDetail}>
				{list.title}
			</span>

			{list.showDetail && (
				<div className="list-detail">
					<Label>
						<Input
							type="checkbox"
							checked={list.completed}
							onChange={toggleListCompletion}
							className="list-checkbox"
						/>
						<span>{list.detail}</span>
					</Label>
				</div>
			)}
		</li>
	);
};

export default List;
