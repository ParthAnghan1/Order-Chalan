function generate(){
['orderNo','gstin','address','orderDate','quality','quantity','rate','totalQty','chalan','payment','perDay','delivery','weaver','brokerName','brokerNo']
.forEach(id=>document.getElementById('p'+id).innerText=document.getElementById(id).value||'-')
}
function download() {
  const element = document.getElementById('preview');
  const name = document.getElementById('orderNo').value || 'order-bill';

  html2canvas(element, {
    scale: 2,                 // consistent quality
    useCORS: true,
    backgroundColor: null,
    width: element.offsetWidth,
    height: element.offsetHeight,
    windowWidth: element.offsetWidth,
    windowHeight: element.offsetHeight
  }).then(canvas => {
    const a = document.createElement('a');
    a.download = name.replace(/[^a-zA-Z0-9_-]/g, '_') + '.png';
    a.href = canvas.toDataURL('image/png');
    a.click();
  });
}
function share(){
html2canvas(document.getElementById('preview')).then(c=>{
c.toBlob(b=>{
let f=new File([b],'order.png',{type:'image/png'});
navigator.canShare&&navigator.canShare({files:[f]})?navigator.share({files:[f]}):window.open('https://wa.me/','_blank')
})
})
}


// ---- Auto Total Quantity (Quantity x No. of Chalan) ----
const qtyField = document.getElementById('quantity');
const chalanField = document.getElementById('chalan');
const totalQtyField = document.getElementById('totalQty');

function calculateTotal(){
  const q = qtyField ? qtyField.value || 0 : 0;
  const c = chalanField ? chalanField.value || 0 : 0;
  if(totalQtyField) totalQtyField.value = Number(q) * Number(c);
}

qtyField?.addEventListener('input', calculateTotal);
chalanField?.addEventListener('input', calculateTotal);

// Also override generate() to set totalQty before printing
if (typeof generate === 'function'){
  const oldGenerate = generate;
  window.generate = function(){
    calculateTotal();
    oldGenerate();
  }
}
// --------------------------------------------


// ---- Date format: yyyy-mm-dd -> dd/mm/yyyy ----
function formatDateToDDMMYYYY(dateStr){
  if(!dateStr) return "";
  const parts = dateStr.split("-");
  if(parts.length !== 3) return dateStr;
  const [yyyy, mm, dd] = parts;
  return `${dd}/${mm}/${yyyy}`;
}

// Override generate to format orderDate before printing
if (typeof generate === 'function'){
  const oldGenerate = generate;
  window.generate = function(){
    const rawDate = document.getElementById('orderDate')?.value;
    if(rawDate && document.getElementById('porderDate')){
      document.getElementById('porderDate').innerText = formatDateToDDMMYYYY(rawDate);
    }
    oldGenerate();
  }
}
// --------------------------------------------

// Ensure generated bill shows dd/mm/yyyy
if (typeof generate === 'function'){
  const oldGenerate = generate;
  window.generate = function(){
    const raw = document.getElementById('orderDate')?.value;
    if(raw && document.getElementById('porderDate')){
      document.getElementById('porderDate').innerText = formatDateToDDMMYYYY(raw);
    }
    oldGenerate();
  }
}


// ---------- FORCE BILL DATE FORMAT (dd/mm/yyyy) ----------
function formatDateToDDMMYYYY(dateStr){
  if(!dateStr) return "";
  const p = dateStr.split("-");
  if(p.length !== 3) return dateStr;
  return p[2] + "/" + p[1] + "/" + p[0];
}

// Patch generate() so bill output is ALWAYS formatted AFTER everything else
if (typeof generate === "function") {
  const oldGenerate = generate;
  window.generate = function(){
    oldGenerate(); // run your original logic first

    // Now FIX the bill output date
    const raw = document.getElementById("orderDate")?.value;
    const billDate = document.getElementById("porderDate");
    if(raw && billDate){
      billDate.innerText = formatDateToDDMMYYYY(raw);
    }
  };
}
