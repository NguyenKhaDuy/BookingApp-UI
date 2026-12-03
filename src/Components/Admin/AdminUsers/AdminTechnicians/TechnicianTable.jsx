import TechnicianRow from './TechnicianRow.jsx';
export default function TechnicianTable({
    filtered,
    loading,
    openDetail,
    openStatusModal,
    setTechnicianDelete,
    setShowDeleteModal,
}) {
    return (
        <div className="w-full min-w-0 overflow-x-auto">
            <table className="w-full min-w-[860px] table-fixed text-left text-sm">
                <thead className="bg-slate-50 text-xs text-slate-600">
                    <tr>
                        <th className="w-[22%] p-3">Kỹ thuật viên</th>
                        <th className="w-[20%] p-3">Liên hệ</th>
                        <th className="w-[14%] p-3">Trạng thái làm việc</th>
                        <th className="w-[14%] p-3">Tài khoản</th>
                        <th className="w-[18%] p-3">Nhân viên thêm</th>
                        <th className="w-[12%] p-2 text-center">Thao tác</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {filtered.map((t) => (
                        <TechnicianRow
                            key={t.id_user}
                            t={t}
                            openDetail={openDetail}
                            openStatusModal={openStatusModal}
                            setTechnicianDelete={setTechnicianDelete}
                            setShowDeleteModal={setShowDeleteModal}
                        />
                    ))}
                    {!filtered.length && (
                        <tr>
                            <td colSpan={6} className="p-10 text-center text-slate-500">
                                {loading ? 'Đang tải...' : 'Không có kỹ thuật viên phù hợp'}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
