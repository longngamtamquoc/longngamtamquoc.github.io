const B=window.BAN,$=i=>document.getElementById(i);
const el=(t,p={},...c)=>{const e=document.createElement(t);for(const k in p)k in e?e[k]=p[k]:e.setAttribute(k,p[k]);e.append(...c);return e};
const cho=s=>/^https:\/\//.test(s||"")?s:"";
document.querySelectorAll("[data-fanpage]").forEach(a=>{a.href=cho(B.fanpage);a.target="_blank";a.rel="noopener"});

// Máy của người xem: bản hợp máy thành nút son lớn, hai bản kia đứng cạnh.
const u=navigator.userAgent,ios=/iPhone|iPad|iPod/i.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1);
const may=/Windows/i.test(u)?"windows":/Macintosh/i.test(u)&&!ios?"mac":"android";
const co=n=>(n/1e9).toFixed(1).replace(".",",")+" GB";
// Chưa phát hành thì nói rõ, không để nút chết.
document.querySelectorAll("[data-tai]").forEach(a=>{const f=B.tai[a.dataset.tai],s=a.querySelector("small");
 a.classList.toggle("chinh",a.dataset.tai==may&&!ios);
 if(f&&cho(f.url)){a.href=f.url;s.textContent=co(f.co)}else{a.setAttribute("aria-disabled","true");s.textContent="Sắp mở tải"}});
$("ghi").textContent=(ios?"Game chưa có bản cho iPhone và iPad. ":"")+(B.phien_ban?`Phiên bản ${B.phien_ban}, ngày ${B.ngay}. Nên tải bằng Wi-Fi.`:"Theo dõi fanpage để biết ngày mở tải.");
const ten={android:"Android",windows:"Windows",mac:"Máy Mac"};
for(const k in ten)if(B.tai[k])$("ma").append(el("dt",{textContent:ten[k]}),el("dd",{textContent:B.tai[k].sha256}));
if(!$("ma").children.length)$("ma").append(el("dd",{textContent:"Sẽ có khi mở tải."}));

// Cách cài: mở sẵn đúng loại máy, đổi bằng chuột hoặc phím mũi tên.
const loai=Object.keys(ten),nut=loai.map(k=>el("button",{type:"button",role:"tab",id:"t_"+k,"aria-controls":k,textContent:ten[k],onclick:()=>mo(k)}));
const mo=k=>loai.forEach((l,i)=>{const d=l==k;$(l).hidden=!d;nut[i].setAttribute("aria-selected",d);nut[i].tabIndex=d?0:-1});
loai.forEach(l=>{$(l).setAttribute("role","tabpanel");$(l).setAttribute("aria-labelledby","t_"+l)});
$("may").append(...nut);mo(may);
$("may").onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const i=(nut.indexOf(document.activeElement)+d+3)%3;mo(loai[i]);nut[i].focus()};
