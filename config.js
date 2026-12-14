// แก้ไขรายการไฟล์และลิงก์ได้ในไฟล์นี้
// ใส่ URL ที่คุณมีสิทธิ์แจกจ่ายเท่านั้น
window.NITA_CONFIG = {
  // จำนวนหน้าสปอนเซอร์ที่ระบบของผู้ให้บริการอนุญาต (อย่าตั้งเพื่อปั่นยอด)
  sponsorSteps: 1,
  apps: [
    {
      id: "sample-ipa",
      name: "ตัวอย่างแอป IPA",
      version: "1.0",
      description: "ตัวอย่างรายการสำหรับทดลองแก้ไขข้อมูล",
      ipaSize: "150 MB",
      ipaUrl: "https://example.com/your-app.ipa",
      hasData: true,
      dataName: "ไฟล์ DATA",
      dataSize: "2.5 GB",
      dataUrl: "https://drive.google.com/your-data-link",
      dataNote: "ติดตั้ง IPA ก่อน แล้วดาวน์โหลด DATA เพิ่มตามคำแนะนำของผู้พัฒนา"
    },
    {
      id: "sample-ipa-only",
      name: "ตัวอย่าง IPA อย่างเดียว",
      version: "1.0",
      description: "ตัวอย่างไฟล์ที่ไม่ต้องดาวน์โหลด DATA เพิ่ม",
      ipaSize: "80 MB",
      ipaUrl: "https://example.com/another-app.ipa",
      hasData: false
    }
  ]
};