const profileDiv = document.getElementById("profileInfo");

async function fetchProfile() {
  try {
    const res = await fetch("http://localhost:3000/api/profile", {
      credentials: "include",
    });

    const data = await res.json();

    if (res.ok) {
      profileDiv.innerHTML = `
        <div class="form-row">
          <div class="form-group">
            <label>ชื่อสกุล/ชื่อบริษัท:</label>
            <p class="form-value">${data.company_name || "-"}</p>
          </div>
          <div class="form-group">
            <label>เลขที่บัตรประชาชน/เลขที่ผู้เสียภาษี:</label>
            <p class="form-value">${data.tax_id || "-"}</p>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>ที่อยู่เลขที่:</label>
            <p class="form-value">${data.address_no || "-"}</p>
          </div>
          <div class="form-group">
            <label>หมู่:</label>
            <p class="form-value">${data.moo || "-"}</p>
          </div>
          <div class="form-group">
            <label>หมู่บ้าน/อาคาร:</label>
            <p class="form-value">${data.village || "-"}</p>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>ซอย:</label>
            <p class="form-value">${data.soi || "-"}</p>
          </div>
          <div class="form-group">
            <label>ถนน:</label>
            <p class="form-value">${data.road || "-"}</p>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>ตำบล/แขวง:</label>
            <p class="form-value">${data.subdistrict || "-"}</p>
          </div>
          <div class="form-group">
            <label>อำเภอ/เขต:</label>
            <p class="form-value">${data.district || "-"}</p>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>จังหวัด:</label>
            <p class="form-value">${data.province || "-"}</p>
          </div>
          <div class="form-group">
            <label>รหัสไปรษณีย์:</label>
            <p class="form-value">${data.zipcode || "-"}</p>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>ติดต่อ:</label>
            <p class="form-value">${data.contact_prefix || "-"} ${
        data.contact_firstname || "-"
      } ${data.contact_lastname || "-"}</p>
          </div>
          <div class="form-group">
            <label>โทรศัพท์ / อีเมล:</label>
            <p class="form-value">${data.phone || "-"} / ${
        data.email || "-"
      }</p>
          </div>
        </div>
      `;
    } else {
      alert(data.error);
      window.location.href = "index.html";
    }
  } catch (err) {
    console.error(err);
    alert("Server error");
  }
}

fetchProfile();
