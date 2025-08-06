import { useQuery, useMutation } from '@apollo/client';
import { Button, notification } from 'antd';
import { useState,  useEffect } from 'react';
import { GET_USERS, DELETE_USER } from '../../entities/user/api/userApi';
import { useUserStore } from '../../entities/user/model/useUserStore';
import UserTable from '../../widgets/userTable';
import UserFormModal from '../../features/user-form/UserFormModel'; 
import UserDeleteModal from '../../features/user-delete/UserDeleteModal';

const UserPage = () => {
  const [isModalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const { setUsers } = useUserStore();
  const { data, refetch } = useQuery(GET_USERS, {
    fetchPolicy: 'cache-and-network',
  });
  
  useEffect(() => {
    if (data) {
      setUsers(data.users);
    }
  }, [data]);
  

  const [deleteUser] = useMutation(DELETE_USER);

  const handleDelete = async (id: string) => {
    await deleteUser({ variables: { id } });
    notification.success({ message: 'User deleted' });
    refetch();
  };

  return (
    <>
        <Button
  type="primary"
  style={{ marginTop: '16px', marginLeft: '16px' }}
  onClick={() => setModalOpen(true)}
>
  Add User
</Button>
      <UserTable
        onEdit={(user) => {
          setEditUser(user);
          setModalOpen(true);
        }}
        onDelete={(id) => setDeleteUserId(id)}
      />
      <UserFormModal
        open={isModalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditUser(null);
        }}
        initialUser={editUser}
        onSuccess={()=>refetch()}
      />
      <UserDeleteModal
        userId={deleteUserId}
        onConfirm={handleDelete}
        onCancel={() => setDeleteUserId(null)}
      />
    </>
  );
};

export default UserPage;