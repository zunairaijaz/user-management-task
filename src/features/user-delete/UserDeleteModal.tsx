import { Modal } from 'antd';

interface Props {
  userId: string | null;
  onConfirm: (id: string) => void;
  onCancel: () => void;
}

const UserDeleteModal = ({ userId, onConfirm, onCancel }: Props) => {
  return (
    <Modal
      title="Confirm Delete"
      open={!!userId}
      onOk={() => userId && onConfirm(userId)}
      onCancel={onCancel}
      okText="Delete"
      okButtonProps={{ danger: true }}
    >
      Are you sure you want to delete this user?
    </Modal>
  );
};

export default UserDeleteModal;