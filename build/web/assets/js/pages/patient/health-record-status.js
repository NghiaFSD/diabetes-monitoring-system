(function (window) {
    const STATUS_META = {
        pending: { label: "Chờ xử lý", className: "pending" },
        processing: { label: "Đang xử lý", className: "pending" },
        completed: { label: "Đã khám", className: "completed" },
        approved: { label: "Đã khám", className: "completed" },
        rejected: { label: "Từ chối", className: "rejected" }
    };

    window.PatientHealthRecordStatus = {
        get(status) {
            const key = String(status || "pending").trim().toLowerCase();
            return STATUS_META[key] || { label: "Chờ xử lý", className: "pending" };
        },

        matches(recordStatus, selectedStatus) {
            if (!selectedStatus) return true;
            const recordKey = String(recordStatus || "").trim().toLowerCase();
            if (selectedStatus === "completed") {
                return recordKey === "completed" || recordKey === "approved";
            }
            return recordKey === selectedStatus;
        }
    };
})(window);
