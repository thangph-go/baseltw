import { Descriptions, Modal } from 'antd';
import type { Exercise } from '../types';
import { getDifficultyTag } from '../utils';

type Props = {
	exercise?: Exercise;
	onClose: () => void;
};

const ExerciseDetailModal = ({ exercise, onClose }: Props) => (
	<Modal title={exercise?.name} visible={!!exercise} footer={null} onCancel={onClose}>
		{exercise ? (
			<Descriptions bordered column={1}>
				<Descriptions.Item label='Nhóm cơ'>{exercise.muscleGroup}</Descriptions.Item>
				<Descriptions.Item label='Mức độ'>{getDifficultyTag(exercise.difficulty)}</Descriptions.Item>
				<Descriptions.Item label='Calo/giờ'>{exercise.caloriesPerHour}</Descriptions.Item>
				<Descriptions.Item label='Mô tả'>{exercise.description}</Descriptions.Item>
				<Descriptions.Item label='Hướng dẫn'>{exercise.instruction}</Descriptions.Item>
			</Descriptions>
		) : null}
	</Modal>
);

export default ExerciseDetailModal;
