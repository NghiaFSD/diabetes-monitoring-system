(async function () {
    const container = document.getElementById("latestRecord");

    function text(value, fallback = "Chưa có") {
        return value && value !== "null" ? value : fallback;
    }

    try {
        const data = await ApiClient.get("/medical-history");
        const record = data.records && data.records[0];
        container.replaceChildren();

        if (!record) {
            container.textContent = "Bạn chưa có hồ sơ sức khỏe nào.";
            return;
        }

        const item = document.createElement("article");
        item.className = "record-item";
        const info = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = `Hồ sơ #${record.healthRecordId}`;
        const date = document.createElement("p");
        date.textContent = `Ngày gửi: ${text(record.createdAt)}`;
        const summary = document.createElement("p");
        summary.textContent = `HbA1c: ${text(record.hba1c)} | BMI: ${text(record.bmi)} | Triệu chứng: ${text(record.symptoms)}`;
        const status = document.createElement("span");
        const statusMeta = PatientHealthRecordStatus.get(record.status);
        status.className = `status-pill ${statusMeta.className}`;
        status.textContent = statusMeta.label;
        const link = document.createElement("a");
        link.className = "btn-page-secondary";
        link.href = ApiClient.buildUrl(`/patient/health-records/detail?id=${record.healthRecordId}`);
        link.textContent = "Xem chi tiết";
        info.append(title, date, summary, status);
        item.append(info, link);
        container.append(item);
    } catch (error) {
        container.textContent = `Không thể tải hồ sơ gần nhất: ${error.message}`;
    }
})();
