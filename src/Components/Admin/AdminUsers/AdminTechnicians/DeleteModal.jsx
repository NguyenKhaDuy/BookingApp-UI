export default function DeleteModal({
    technicianDelete,
    setShowDeleteModal,
    setTechnicianDelete,
    deleteTechnician,
    loading,
}) {
    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3">
            <div className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl">
                <h2 className="text-xl font-bold">Xác nhận xóa kỹ thuật viên</h2>
                <p className="mt-3 text-gray-600">
                    Bạn có chắc muốn xóa <b>{technicianDelete?.full_name}</b>?
                </p>
                <p className="text-sm text-gray-500">{technicianDelete?.email}</p>
                <div className="mt-6 flex justify-end gap-3">
                    <button
                        onClick={() => {
                            setShowDeleteModal(false);
                            setTechnicianDelete(null);
                        }}
                        className="rounded-lg border px-4 py-2"
                    >
                        Hủy
                    </button>
                    <button
                        onClick={deleteTechnician}
                        disabled={loading}
                        className="rounded-lg bg-red-600 px-4 py-2 font-semibold text-white disabled:opacity-50"
                    >
                        Xóa
                    </button>
                </div>
            </div>
        </div>
    );
}
