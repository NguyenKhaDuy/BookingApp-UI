import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useRoleManager from './useRoleManager';
import RoleHeader from './RoleHeader';
import RoleTable from './RoleTable';
import RolePagination from './RolePagination';
import RoleFormModal from './RoleFormModal';
import DeleteRoleModal from './DeleteRoleModal';

export default function RoleManager() {
    const state = useRoleManager();
    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow">
                <RoleHeader {...state} />
                <RoleTable {...state} />
                <RolePagination {...state} />
            </div>
            {state.modalOpen && <RoleFormModal {...state} />}
            {state.confirmOpen && <DeleteRoleModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
