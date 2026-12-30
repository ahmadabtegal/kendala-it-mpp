
const API = {
  get(params) {
    return new Promise((resolve,reject)=>{
      const cb='__itcb_'+Date.now()+'_'+Math.random().toString(36).slice(2);
      const script=document.createElement('script');
      const timer=setTimeout(()=>{cleanup();reject(new Error('Waktu koneksi habis. Periksa deployment Apps Script.'));},20000);
      function cleanup(){clearTimeout(timer);delete window[cb];script.remove();}
      window[cb]=(data)=>{cleanup();resolve(data);};
      const q=new URLSearchParams({...params,callback:cb});
      script.src=window.APP_CONFIG.API_URL+'?'+q.toString();
      script.onerror=()=>{cleanup();reject(new Error('Tidak dapat menghubungi backend Apps Script.'));};
      document.body.appendChild(script);
    });
  },
  async post(data) {
    // text/plain avoids a CORS preflight. Validate this cross-origin path on the deployed GitHub Pages domain.
    const response=await fetch(window.APP_CONFIG.API_URL,{
      method:'POST',
      headers:{'Content-Type':'text/plain;charset=UTF-8'},
      body:JSON.stringify(data),
      redirect:'follow'
    });
    const raw=await response.text();
    try{return JSON.parse(raw);}catch(e){throw new Error('Respons backend tidak dapat dibaca. Pastikan deployment Apps Script versi terbaru dan akses Anyone.');}
  }
};
function showNotice(el,msg,type='info'){el.textContent=msg;el.className='notice show '+type;}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function statusLabel(s){return ({MENUNGGU:'Menunggu',DIPROSES:'Diproses',MENUNGGU_KONFIRMASI:'Menunggu Konfirmasi',SELESAI:'Selesai',TIDAK_DAPAT_DITANGANI:'Tidak Dapat Ditangani'})[s]||s||'-';}
