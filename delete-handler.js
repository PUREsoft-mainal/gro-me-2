const DELETE_PASSCODE = "010274";

async function confirmAndDeleteRecord(index) {
    const enteredPass = prompt("🔐 أدخل الرقم السري للإدارة لتأكيد حذف هذا البيان نهائياً:");
    if (enteredPass === null) return;

    if (enteredPass !== DELETE_PASSCODE) {
        alert("❌ الرقم السري غير صحيح! تم إلغاء عملية الحذف.");
        return;
    }

    const rec = allRecords[index];
    if (!rec) return;

    try {
        const res = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
                action: "delete",
                timestamp: rec.timestamp,
                deviceID: rec.deviceID
            })
        });
        const result = await res.json();
        if (result.success) {
            alert("✅ تم حذف البيان بنجاح.");
            loadData();
        } else {
            alert("⚠️ تعذر الحذف من السحابة: " + (result.error || "خطأ غير معروف"));
        }
    } catch (e) {
        alert("❌ حدث خطأ في الاتصال بالخادم أثناء الحذف.");
    }
}
