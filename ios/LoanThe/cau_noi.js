// Cầu nối giữa game và app iOS. Chạy trước game. File HTML gốc không bị sửa.
// App đặt sẵn window.__banSao (chuỗi JSON hoặc null) mỗi khi tự mở trang.
(function(){
 var cong=window.webkit&&webkit.messageHandlers&&webkit.messageHandlers.app;if(!cong)return;
 function gui(viec,o){o=o||{};o.viec=viec;try{cong.postMessage(o)}catch(e){}}

 // ----- Tiếng: vẫn phát khi gạt nút im lặng; game có nút tắt tiếng riêng -----
 try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}

 // ----- Save: iOS có thể xóa hoặc ghi trễ localStorage, nên app giữ thêm một bản sao thành tệp -----
 var DAU="app_ios_dau",dat=Storage.prototype.setItem,bo=Storage.prototype.removeItem,hen=0;
 function dau(){return +localStorage.getItem(DAU)||0}
 function khoiPhuc(){
  var s=window.__banSao;delete window.__banSao;if(!s)return;
  var b=JSON.parse(s);if(!(+b[DAU]>dau()))return; // bản trong máy mới bằng hoặc hơn: giữ nguyên
  Object.keys(localStorage).forEach(function(k){if(!(k in b))bo.call(localStorage,k)});
  Object.keys(b).forEach(function(k){dat.call(localStorage,k,b[k])});
 }
 function chep(){
  clearTimeout(hen);hen=0;
  try{
   dat.call(localStorage,DAU,String(Math.max(Date.now(),dau()+1)));
   var b={};Object.keys(localStorage).forEach(function(k){b[k]=localStorage.getItem(k)});
   gui("banSao",{noiDung:JSON.stringify(b)});
  }catch(e){}
 }
 function henChep(){if(!hen)hen=setTimeout(chep,3000)}
 try{khoiPhuc()}catch(e){}
 Storage.prototype.setItem=function(k,v){dat.call(this,k,v);if(this===localStorage)henChep()};
 Storage.prototype.removeItem=function(k){bo.call(this,k);if(this===localStorage)henChep()};
 // App gọi khi người chơi rời game
 window.appLuuNgay=function(){
  var n=document.getElementById("saveChar");if(n&&n.onclick)try{n.click()}catch(e){}
  chep();
 };
 document.addEventListener("visibilitychange",function(){if(document.hidden)appLuuNgay()});
 window.addEventListener("pagehide",chep); // reset hoặc nhập save xong game tự tải lại trang

 // ----- Xuất save: WebView không tự tải blob, nên đọc nội dung rồi nhờ app mở bảng Chia sẻ -----
 var kho={},tao=URL.createObjectURL,xoa=URL.revokeObjectURL,bam=HTMLAnchorElement.prototype.click;
 URL.createObjectURL=function(b){var u=tao.call(URL,b);if(b instanceof Blob)kho[u]=b;return u};
 URL.revokeObjectURL=function(u){delete kho[u];return xoa.call(URL,u)};
 HTMLAnchorElement.prototype.click=function(){
  var b=kho[this.href],ten=this.download;
  if(!b||!ten)return bam.call(this);
  var r=new FileReader();
  r.onload=function(){gui("luuTep",{ten:ten,noiDung:String(r.result)})};
  r.onerror=function(){gui("bao",{noiDung:"Không đọc được save để xuất."})};
  r.readAsText(b);
 };
})();
