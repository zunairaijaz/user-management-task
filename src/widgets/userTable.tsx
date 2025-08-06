import { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { Button, Space, Tag, Tooltip, Dropdown, Menu } from 'antd';
import type { ColDef } from 'ag-grid-community';
import { useUserStore } from '../entities/user/model/useUserStore';
import type { User } from '../entities/user/types/index';
import { ModuleRegistry, AllCommunityModule } from 'ag-grid-community';

ModuleRegistry.registerModules([AllCommunityModule]);

interface Props {
	onEdit: (user: User) => void;
	onDelete: (id: string) => void;
}

const statusColor = {
	active: 'green',
	banned: 'red',
	pending: 'gold',
} as const;

const roleOptions = ['admin', 'user', 'moderator'];

const UserTable = ({ onEdit, onDelete }: Props) => {
	const { users } = useUserStore();

	const columns = useMemo<ColDef[]>(() => [
		{ field: 'id', headerName: 'ID', sortable: true },
		{ field: 'name', headerName: 'Name', sortable: true },
		{ field: 'email', headerName: 'Email', filter: true },
		{
			field: 'role',
			headerName: 'Role',
			cellRenderer: ({ value, data }) => (
				<Dropdown
					menu={{
						items: roleOptions.map((role) => ({
							key: role,
							label: role,
							onClick: () => console.log(`Change role of ${data.id} to ${role}`),
						})),
					}}
				>
					<Button size="small">{value}</Button>
				</Dropdown>
			),
		},
		{
			field: 'status',
			headerName: 'Status',
			cellRenderer: ({ value }) => (
				<Tag color={statusColor[value]}>{value.toUpperCase()}</Tag>
			),
		},
		{
			field: 'createdAt',
			headerName: 'Registration Date',
			sortable: true,
			cellRenderer: ({ value }) => {
				const date = new Date(value);
				return (
					<Tooltip title={date.toISOString()}>
						{date.toLocaleDateString('en-GB')} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
					</Tooltip>
				);
			},
		},
		{
			headerName: 'Actions',
			field: 'actions',
			cellRenderer: ({ data }) => (
				<Space>
					<Button size="small" onClick={() => onEdit(data)}>Edit</Button>
					<Button size="small" danger onClick={() => onDelete(data.id)}>Delete</Button>
				</Space>
			),
		},
	], [onEdit, onDelete]);

	return (
		<div className="ag-theme-alpine" style={{ height: 600, marginTop: 16 }}>
			<AgGridReact
				rowData={users}
				columnDefs={columns}
				pagination={true}
				paginationPageSize={10}
				paginationPageSizeSelector={[10, 20, 50, 100]}
				domLayout="autoHeight"
			/>
		</div>
	);
};

export default UserTable;
