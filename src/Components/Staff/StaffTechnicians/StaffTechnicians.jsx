import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import AddTechnicianModal from '../../Admin/AddTechnicianModal/AddTechnicianModal.jsx';
import useStaffTechnicians from './useStaffTechnicians';
import TechnicianHeader from './TechnicianHeader';
import TechnicianStats from './TechnicianStats';
import TechnicianToolbar from './TechnicianToolbar';
import TechnicianTable from './TechnicianTable';
import TechnicianPagination from './TechnicianPagination';
import TechnicianDetailModal from './TechnicianDetailModal';
export default function StaffTechnicians() {
    const state = useStaffTechnicians();
    return (
        <div className="w-full min-w-0 max-w-full bg-slate-50 p-3 md:p-5">
            <TechnicianHeader {...state} />
            <TechnicianStats {...state} />
            <div className="min-w-0 max-w-full overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
                <TechnicianToolbar {...state} />
                <TechnicianTable {...state} />
                <TechnicianPagination {...state} />
            </div>
            <LoadingOverlay show={state.loading} />
            {state.showDetail && <TechnicianDetailModal {...state} />}
            <AddTechnicianModal
                staffId={state.staffId}
                show={state.showAddModal}
                onClose={() => state.setShowAddModal(false)}
                onSuccess={() => {
                    state.setShowAddModal(false);
                    state.fetchTechnicians(state.currentPage);
                }}
            />
        </div>
    );
}
