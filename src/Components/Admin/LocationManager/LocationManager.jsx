import React from 'react';
import LoadingOverlay from '../../../Layouts/LoadingOverLay/LoadingOverlay';
import useLocationManager from './useLocationManager.js';
import LocationHeader from './LocationHeader.jsx';
import LocationSearch from './LocationSearch.jsx';
import LocationTable from './LocationTable.jsx';
import LocationPagination from './LocationPagination.jsx';
import LocationFormModal from './LocationFormModal.jsx';
import DeleteLocationModal from './DeleteLocationModal.jsx';
export default function LocationManager() {
    const state = useLocationManager();
    return (
        <div className="space-y-6 p-6">
            <LocationHeader {...state} />
            <LocationSearch {...state} />
            <LocationTable {...state} />
            <LocationPagination {...state} />
            {state.modalOpen && <LocationFormModal {...state} />}
            {state.confirmOpen && <DeleteLocationModal {...state} />}
            <LoadingOverlay show={state.loading} />
        </div>
    );
}
