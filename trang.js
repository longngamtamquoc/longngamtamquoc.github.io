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
$("ghi").textContent=(ios?"Game chưa có bản cho iPhone và iPad. ":"")+(B.phien_ban?`Bản cài ${B.phien_ban}, ngày ${B.ngay}. `+(B.ban_moi&&B.ban_moi!=B.phien_ban?`Vào game bấm Cập nhật để lên ${B.ban_moi}.`:"Nên tải bằng Wi-Fi."):"Theo dõi fanpage để biết ngày mở tải.");
const ten={android:"Android",windows:"Windows",mac:"Máy Mac"};
for(const k in ten)if(B.tai[k])$("ma").append(el("dt",{textContent:ten[k]}),el("dd",{textContent:B.tai[k].sha256}));
if(!$("ma").children.length)$("ma").append(el("dd",{textContent:"Sẽ có khi mở tải."}));

// Hàng tab: bấm hoặc phím mũi tên. ds = [{khoa, ten, o}] với o là khối nội dung.
const tab=(hang,ds,dau)=>{const nut=ds.map((t,i)=>el("button",{type:"button",role:"tab",id:"t_"+t.khoa,"aria-controls":t.o.id,textContent:t.ten,onclick:()=>mo(i)}));
 const mo=i=>ds.forEach((t,n)=>{t.o.hidden=n!=i;nut[n].setAttribute("aria-selected",n==i);nut[n].tabIndex=n==i?0:-1});
 ds.forEach(t=>{t.o.setAttribute("role","tabpanel");t.o.setAttribute("aria-labelledby","t_"+t.khoa)});
 hang.append(...nut);mo(dau);
 hang.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(!d)return;e.preventDefault();const i=(nut.indexOf(document.activeElement)+d+ds.length)%ds.length;mo(i);nut[i].focus()}};

// Sự kiện: trạng thái tính theo giờ Hà Nội lúc mở trang, việc đã hết xuống cuối.
const S=B.su_kien,gio=t=>Date.parse(t+":00+07:00"),ngay=t=>{const[,m,d]=t.slice(0,10).split("-");return +d+"/"+ +m},nay=Date.now();
const het=k=>nay>=gio(k.den);
$("sk_ten").textContent=S.ten;$("sk_chu").textContent=S.chu;
// Phần mở ra khi bấm: giờ chính xác, luật chơi (ban.js) và bảng thưởng (chi_tiet.js).
const chi=(may,e)=>el("div",{className:"ct"},el("ul",{},...[`Từ 4:00 ngày ${ngay(e.tu)} đến 4:00 ngày ${ngay(e.den)}.`,...(e.luat||[])].map(x=>el("li",{textContent:x}))),
 ...(e.ma||[]).flatMap(k=>((window.CHI_TIET||{})[may]||{})[k]||[]).map(b=>el("section",{},el("h4",{textContent:b.ten}),el("dl",{},...b.dong.flatMap(([a,c])=>[el("dt",{textContent:a}),el("dd",{textContent:c})])))));
const o=S.may.map((m,i)=>{const ds=m.ds.slice().sort((a,b)=>het(a)-het(b));
 const k=el("div",{id:"sk_"+i},...(m.chu?[el("p",{textContent:m.chu})]:[]),el("div",{},...ds.map(e=>el("details",{className:"sk"+(het(e)?" het":"")},el("summary",{},el("time",{},ngay(e.tu)+" – "+ngay(e.den),el("small",{textContent:het(e)?"Đã kết thúc":nay<gio(e.tu)?"Sắp mở":"Đang diễn ra"})),el("h3",{textContent:e.ten}),el("p",{textContent:e.chu})),chi(m.ten,e)))));
 $("sk_ds").append(k);return{khoa:"sk"+i,ten:m.ten,o:k}});
tab($("sk_may"),o,0);
const con=S.may.flatMap(m=>m.ds).filter(e=>!het(e)&&nay>=gio(e.tu));
if(con.length){$("bao").textContent=S.ten+": xem các hoạt động đang mở";$("bao").hidden=false}
$("tin").append(...B.tin.map(t=>el("article",{},el("small",{textContent:t.ngay+" · "+t.loai}),el("h3",{},cho(t.dan)?el("a",{href:cho(t.dan),target:"_blank",rel:"noopener",textContent:t.ten}):t.ten),...(t.ds?[el("ul",{},...t.ds.map(x=>el("li",{textContent:x})))]:[]),...(t.chu?[el("p",{textContent:t.chu})]:[]))));

// Áo Tết: logo sáng, cánh hoa rơi.
if(document.documentElement.classList.contains("tet")){$("logo").src="hinh/logo.webp";document.querySelector('meta[name="theme-color"]').content="#5d1420";
 const c=document.querySelector(".canh");for(let i=0;i<16;i++){const p=el("i");p.style.cssText=`left:${(i*6.4+3)%104}%;animation-duration:${9+i*7%8}s;animation-delay:-${i*5%17}s;scale:${.7+i%4*.16}`;c.append(p)}}

// Cách cài: mở sẵn đúng loại máy.
const loai=Object.keys(ten);
tab($("may"),loai.map(k=>({khoa:k,ten:ten[k],o:$(k)})),loai.indexOf(may));
