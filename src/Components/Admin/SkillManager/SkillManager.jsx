import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useSkillManager from './useSkillManager';
import SkillHeader from './SkillHeader';
import SkillTable from './SkillTable';
import SkillPagination from './SkillPagination';
import SkillFormModal from './SkillFormModal';
import DeleteSkillModal from './DeleteSkillModal';

export default function SkillManager() {
    const state = useSkillManager();
    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <div className="mx-auto max-w-4xl rounded-xl bg-white p-6 shadow">
                <SkillHeader {...state} />
                <SkillTable {...state} />
                <SkillPagination {...state} />
            </div>
            {state.modalOpen && <SkillFormModal {...state} />}
            {state.confirmOpen && <DeleteSkillModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
