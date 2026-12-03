import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useManageLevel from './useManageLevel';
import LevelHeader from './LevelHeader';
import LevelTable from './LevelTable';
import LevelPagination from './LevelPagination';
import LevelFormModal from './LevelFormModal';
import DeleteLevelModal from './DeleteLevelModal';

export default function ManageLevel() {
    const state = useManageLevel();
    return (
        <div className="space-y-5 p-6">
            <LevelHeader {...state} />
            <LevelTable {...state} />
            <LoadingOverlay show={state.loading} />
            <LevelPagination {...state} />
            {state.confirmDeleteId !== null && <DeleteLevelModal {...state} />}
            {state.modalOpen && <LevelFormModal {...state} />}
        </div>
    );
}
