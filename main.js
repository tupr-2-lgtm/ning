// Navbar และ Footer เขียนไว้ใน HTML ของแต่ละหน้าแล้ว
// รูปที่โหลดไม่ได้ -> แสดงกรอบแทน
document.querySelectorAll("img").forEach(i=>i.addEventListener("error",()=>{i.src="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#dbeafe"/><text x="50%" y="50%" text-anchor="middle" fill="#1e40af" font-size="28">ใส่รูปของคุณที่นี่</text></svg>');},{once:true}));
// ===== Lightbox (รูปที่มี data-lightbox) =====
const lb=document.getElementById("lightbox");
if(lb){document.querySelectorAll("[data-lightbox]").forEach(i=>i.addEventListener("click",()=>{lb.querySelector("img").src=i.src;lb.querySelector("img").alt=i.alt;lb.classList.replace("hidden","flex");}));lb.onclick=()=>lb.classList.replace("flex","hidden");}
// ===== กรองผลงาน + Modal =====
const cards=document.querySelectorAll(".project-card");
document.querySelectorAll(".filter-btn").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".filter-btn").forEach(x=>x.classList.remove("bg-blue-700","text-white"));b.classList.add("bg-blue-700","text-white");
  cards.forEach(c=>c.classList.toggle("hidden",b.dataset.filter!=="all"&&c.dataset.cat!==b.dataset.filter));}));
const modal=document.getElementById("modal");
if(modal){const close=()=>modal.classList.replace("flex","hidden");
  cards.forEach(c=>c.querySelector(".open-modal").addEventListener("click",()=>{
    modal.querySelector("img").src=c.querySelector("img").src;
    modal.querySelector("h3").textContent=c.dataset.title;modal.querySelector("p").textContent=c.dataset.desc;
    modal.classList.replace("hidden","flex");}));
  modal.addEventListener("click",e=>{if(e.target===modal)close()});modal.querySelector("button").onclick=close;
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){close();lb&&lb.classList.replace("flex","hidden")}});}
// ฟอร์มติดต่อ (ตัวอย่าง: ยังไม่ส่งข้อมูลจริง)
const f=document.getElementById("contactForm");if(f)f.onsubmit=e=>{e.preventDefault();document.getElementById("formMsg").textContent="ขอบคุณ! ส่งข้อความเรียบร้อยแล้ว (ตัวอย่าง)";f.reset();};
