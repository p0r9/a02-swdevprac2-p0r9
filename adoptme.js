function handleSubmit() {

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let phone = document.getElementById("phone").value;
    let petcount = document.getElementById("petcount").value;
    let confirmCheck = document.getElementById("confirm").checked;

    if (fname === "" || lname === "") {
        alert("กรุณากรอกชื่อและนามสกุล");
        return;
    }

    if (phone === "") {
        alert("กรุณากรอกเบอร์ติดต่อ");
        return;
    }

    if (petcount === "") {
        alert("กรุณากรอกจำนวนสัตว์เลี้ยงที่มีอยู่ปัจจุบัน");
        return;
    }

    let petNum = Number(petcount);

    if (isNaN(petNum) || petNum < 0 || petNum > 100) {
        alert("จำนวนสัตว์เลี้ยงต้องเป็นตัวเลขระหว่าง 0 ถึง 100 เท่านั้น");
        return;
    }

    if (!confirmCheck) {
        alert("กรุณากดยินยอม");
        return;
    }
    else {
        alert("ส่งฟอร์มแล้ว !!!!");
        return;
    }

    document.getElementById("success-msg").style.display = "block";
}