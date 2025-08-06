import { Modal, Form, Input, Select, Button } from 'antd';
import { useMutation } from '@apollo/client';
import { ADD_USER, UPDATE_USER, GET_USERS } from '../../entities/user/api/userApi'; // Include GET_USERS query
import type { User } from '../../entities/user/types/index';
import { SuccessNotification, ErrorNotification } from '../../widgets/userNotifications';

interface Props {
  open: boolean;
  onClose: () => void;
  initialUser: User | null;
  onSuccess: () => void;
}

const UserFormModal = ({ open, onClose, initialUser, onSuccess }: Props) => {
  const [form] = Form.useForm();
  const [addUser] = useMutation(ADD_USER);
  const [updateUser] = useMutation(UPDATE_USER);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
  
      if (initialUser) {
        await updateUser({ variables: { id: initialUser.id, input: values } });
        SuccessNotification('User updated successfully', '');
      } else {
        await addUser({ variables: { input: values } });
        SuccessNotification('User added successfully', '');
      }
  
      onSuccess();
      onClose();
      form.resetFields();
    } catch (err) {
      console.error(err);
      ErrorNotification('Error', 'Something went wrong');
    }
  };
  

  return (
    <Modal
      title={initialUser ? 'Edit User' : 'Add User'}
      open={open}
      onCancel={onClose}
      footer={null}
      destroyOnHidden={true}
    >
      <Form
        form={form}
        layout="vertical"
        initialValues={initialUser || { status: 'active', role: 'user' }}
        preserve={false}
      >
        <Form.Item name="name" label="Name" rules={[{ required: true, message: 'Name is required' }]}> 
          <Input />
        </Form.Item>

        <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}> 
          <Input />
        </Form.Item>

        <Form.Item name="role" label="Role" rules={[{ required: true }]}> 
          <Select options={[{ value: 'admin' }, { value: 'user' }, { value: 'moderator' }]} />
        </Form.Item>

        <Form.Item name="status" label="Status" rules={[{ required: true }]}> 
          <Select options={[{ value: 'active' }, { value: 'banned' }, { value: 'pending' }]} />
        </Form.Item>

        <Form.Item>
          <Button type="primary" onClick={handleSubmit} style={{ marginRight: 8 }}>Save</Button>
          <Button onClick={onClose}>Cancel</Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserFormModal;