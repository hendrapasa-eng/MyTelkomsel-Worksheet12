const screens = ["dashboard","home","detail","data","payment","success","history"];
let selectedPackage = {name:"Combo Sakti 15 GB", price:50000, validity:"30 hari"};
let transactions = [];
const pulseBalance = 25000;
const formatRupiah = n => "Rp" + Number(n).toLocaleString("id-ID");

function go(name){
  screens.forEach(s => document.getElementById("screen-"+s).classList.toggle("active",s===name));
  const purchaseStep = {home:1,detail:2,data:3,payment:4,success:5};
  const step = purchaseStep[name] || 0;
  document.querySelectorAll(".step").forEach(el=>{
    const n=Number(el.dataset.step);
    el.classList.toggle("active",step>0 && n===step);
    el.classList.toggle("done",step>0 && n<step);
  });
  document.querySelectorAll(".nav-item").forEach(el=>{
    const target=el.dataset.go;
    el.classList.toggle("active",
      (name==="dashboard" && target==="dashboard") ||
      (["home","detail","data","payment","success"].includes(name) && target==="home") ||
      (name==="history" && target==="history")
    );
  });
  window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll("[data-go]").forEach(el=>el.addEventListener("click",()=>go(el.dataset.go)));

document.querySelectorAll(".package-card").forEach(card=>card.addEventListener("click",()=>{
  selectedPackage={name:card.dataset.package,price:Number(card.dataset.price),validity:card.dataset.validity};
  document.getElementById("detail-name").textContent=selectedPackage.name;
  document.getElementById("detail-quota").textContent=(selectedPackage.name.match(/\d+\sGB/)||[""])[0];
  document.getElementById("detail-validity").textContent=selectedPackage.validity;
  document.getElementById("detail-price").textContent=formatRupiah(selectedPackage.price);
  go("detail");
}));

const phone=document.getElementById("phone"), fullname=document.getElementById("fullname");
document.getElementById("edit-data").addEventListener("click",()=>{
  const editing=phone.disabled;
  phone.disabled=!editing; fullname.disabled=!editing;
  document.getElementById("edit-data").textContent=editing?"Selesai mengubah":"Ubah data";
  document.getElementById("edit-hint").textContent=editing?"Silakan perbarui data yang diperlukan.":"Data dapat diubah jika sudah tidak sesuai.";
  if(editing) phone.focus();
});

document.getElementById("confirm-data").addEventListener("click",()=>{
  const digits=phone.value.replace(/\D/g,"");
  if(digits.length<10 || !fullname.value.trim()){alert("Periksa kembali nama dan nomor telepon.");return;}
  document.getElementById("summary-package").textContent=selectedPackage.name;
  document.getElementById("summary-price").textContent=formatRupiah(selectedPackage.price);
  document.getElementById("summary-phone").textContent=phone.value;
  document.getElementById("total-price").textContent=formatRupiah(selectedPackage.price);
  updatePaymentAvailability();
  go("payment");
});

function updatePaymentAvailability(){
  const selected=document.querySelector('input[name="method"]:checked');
  const isPulse=selected && selected.parentElement.textContent.includes("Pulsa");
  const warning=document.getElementById("payment-warning");
  const button=document.getElementById("pay-now");
  if(isPulse && pulseBalance < selectedPackage.price){
    warning.hidden=false;
    warning.textContent=`Saldo pulsa ${formatRupiah(pulseBalance)} tidak mencukupi. Harga paket ${formatRupiah(selectedPackage.price)}. Silakan pilih metode pembayaran lain atau isi ulang pulsa.`;
    button.disabled=true;
    button.classList.add("disabled");
  }else{
    warning.hidden=true;
    button.disabled=false;
    button.classList.remove("disabled");
  }
}
document.querySelectorAll('input[name="method"]').forEach(radio=>{
  radio.addEventListener("change",()=>{
    document.querySelectorAll(".method").forEach(m=>m.classList.toggle("selected",m.contains(radio)));
    updatePaymentAvailability();
  });
});

document.getElementById("pay-now").addEventListener("click",()=>{
  updatePaymentAvailability();
  if(document.getElementById("pay-now").disabled) return;
  const method=document.querySelector('input[name="method"]:checked').parentElement.textContent.trim();
  const transaction={
    package:selectedPackage.name,
    price:selectedPackage.price,
    phone:phone.value,
    method:method,
    date:new Date().toLocaleString("id-ID")
  };
  transactions.unshift(transaction);
  renderHistory();
  document.getElementById("receipt-package").textContent=selectedPackage.name;
  document.getElementById("receipt-phone").textContent=phone.value;
  document.getElementById("receipt-price").textContent=formatRupiah(selectedPackage.price);
  go("success");
});

function renderHistory(){
  const list=document.getElementById("history-list");
  if(!transactions.length){
    list.innerHTML=`<div class="empty-history"><div class="empty-icon">▤</div><strong>Belum ada transaksi</strong><p class="muted">Transaksi yang berhasil dilakukan akan muncul di halaman ini.</p><button class="primary" data-go="home">Mulai beli paket</button></div>`;
    list.querySelector("[data-go]").addEventListener("click",()=>go("home"));
    return;
  }
  list.innerHTML=transactions.map(t=>`
    <div class="history-item">
      <div class="history-symbol">✓</div>
      <div class="history-info"><strong>${t.package}</strong><span>${t.phone} · ${t.date}</span><small>Metode: ${t.method}</small></div>
      <div class="history-price"><strong>${formatRupiah(t.price)}</strong><span>Berhasil (simulasi)</span></div>
    </div>`).join("");
}
document.querySelectorAll(".nav-item").forEach(el=>el.addEventListener("click",()=>go(el.dataset.go)));
