const B=window.BAN,$=i=>document.getElementById(i);
const el=(t,p={},...c)=>{const e=document.createElement(t);for(const k in p)k in e?e[k]=p[k]:e.setAttribute(k,p[k]);e.append(...c);return e};
const cho=s=>/^https:\/\//.test(s||"")?s:"";
document.querySelectorAll("[data-fanpage]").forEach(a=>{a.href=cho(B.fanpage);a.target="_blank";a.rel="noopener"});

// Nút tải: chưa phát hành thì nói rõ, không để nút chết.
const co=n=>(n/1e9).toFixed(1).replace(".",",")+" GB";
document.querySelectorAll("[data-tai]").forEach(a=>{const f=B.tai[a.dataset.tai],s=a.querySelector("small");
 if(f&&cho(f.url)){a.href=f.url;s.textContent=co(f.co)}else{a.setAttribute("aria-disabled","true");s.textContent="Sắp mở tải"}});
const may=/Android/i.test(navigator.userAgent)?"":/iPhone|iPad/i.test(navigator.userAgent)?"Game chưa có bản cho iPhone và iPad. ":/Windows/i.test(navigator.userAgent)?"Game chưa có bản cho Windows. ":/Macintosh/i.test(navigator.userAgent)?"Game chưa có bản cho máy Mac. ":"";
$("ghi").textContent=may+(B.phien_ban?`Phiên bản ${B.phien_ban}, ngày ${B.ngay}. Nên tải bằng Wi-Fi.`:"Theo dõi fanpage để biết ngày mở tải.");
for(const [k,t] of [["android","Android"],["mac","Máy Mac"]])if(B.tai[k])$("ma").append(el("dt",{textContent:t}),el("dd",{textContent:B.tai[k].sha256}));
if(!$("ma").children.length)$("ma").append(el("dd",{textContent:"Sẽ có khi mở tải."}));

// Tab dùng chung: chọn bằng chuột hoặc phím mũi tên.
function tab(o,ds,chon){const n=ds.map((t,i)=>el("button",{type:"button",role:"tab",textContent:t,onclick:()=>ve(i)}));
 const ve=i=>{n.forEach((b,j)=>{b.setAttribute("aria-selected",i==j);b.tabIndex=i==j?0:-1});chon(i)};
 o.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;e.preventDefault();const i=(n.indexOf(document.activeElement)+d+n.length)%n.length;ve(i);n[i].focus()});
 o.append(...n);ve(0)}

const loai=["Tất cả",...new Set(B.tin.map(t=>t.loai))];
tab($("tinTab"),loai,i=>$("tinDs").replaceChildren(...B.tin.filter(t=>!i||t.loai==loai[i]).slice(0,7).map(t=>el("li",{},cho(t.dan)?el("a",{href:t.dan,target:"_blank",rel:"noopener",textContent:t.ten}):el("b",{textContent:t.ten}),el("time",{textContent:t.ngay}),...(t.chu?[el("p",{textContent:t.chu})]:[])))));

const tranh=[["tranh2","Lửa cháy Xích Bích"],["tranh3","Tuyết phủ đường hành quân"],["tranh4","Ba quân dàn trận dưới thành"],["tranh1","Gảy đàn trên thành lũy"]];
const hinh=tranh.map(([a,t])=>el("figure",{},el("img",{src:`anh/${a}.webp`,alt:t,loading:"lazy"}),el("figcaption",{textContent:t})));
const cham=tranh.map(([,t],i)=>el("button",{type:"button","aria-label":"Tranh "+(i+1)+": "+t,onclick:()=>{doi(i);clearInterval(hen)}}));
const doi=i=>{dang=i;hinh.forEach((h,j)=>h.classList.toggle("hien",i==j));cham.forEach((c,j)=>c.setAttribute("aria-current",i==j))};
let dang=0,hen;$("tranh").append(...hinh,el("div",{className:"cham"},...cham));doi(0);
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)hen=setInterval(()=>doi((dang+1)%tranh.length),6000);

const muc=[["Dựng thành","thanh","Từ ruộng lúa, doanh trại tới khoa kỹ, tháp thí luyện: mỗi kiến trúc mở thêm việc để làm và sức mạnh cho đội quân."],
["Ra trận","tran","Đánh theo lượt. Thắng bại nằm ở cách chọn tướng, xếp trận và khắc chế binh chủng, không phải ở tốc độ bấm."],
["Nuôi tướng","tuong_man","Rèn Vũ Khí Đặc Biệt, Ấn Kế Thừa, Mệnh Cách và đưa tướng qua từng bậc Giác Ngộ."],
["Tranh thiên hạ","ban_do","Hơn 200 phó bản từ Hoàng Cân khởi nghĩa tới Xích Bích, cùng bản đồ các thành để chinh phục."]];
tab($("mucNut"),muc.map(m=>m[0]),i=>{$("mucAnh").src=`anh/${muc[i][1]}.webp`;$("mucAnh").alt="Màn "+muc[i][0];$("mucChu").textContent=muc[i][2]});

const phe={"Thục":"luu_bi:Lưu Bị,gia_cat_luong:Gia Cát Lượng,quan_vu:Quan Vũ,truong_phi:Trương Phi,trieu_van:Triệu Vân,ma_sieu:Mã Siêu,hoang_trung:Hoàng Trung,hoang_nguyet_anh:Hoàng Nguyệt Anh",
"Ngụy":"tao_thao:Tào Tháo,gia_hu:Giả Hử,truong_lieu:Trương Liêu,dien_vi:Điển Vi,hua_chu:Hứa Chử,quach_gia:Quách Gia,chan_co:Chân Cơ,ha_hau_don:Hạ Hầu Đôn",
"Ngô":"ton_sach:Tôn Sách,chu_du:Chu Du,ton_quyen:Tôn Quyền,luc_ton:Lục Tốn,cam_ninh:Cam Ninh,thai_su_tu:Thái Sử Từ,dai_kieu:Đại Kiều,ton_thuong_huong:Tôn Thượng Hương",
"Quần Hùng":"lu_bo:Lữ Bố,dieu_thuyen:Điêu Thuyền,dong_trac_thuong:Đổng Trác,vien_thieu:Viên Thiệu,truong_giac:Trương Giác,hoa_da:Hoa Đà,tu_ma_y:Tư Mã Ý,cao_thuan:Cao Thuận"};
tab($("phe"),Object.keys(phe),i=>$("mat").replaceChildren(...Object.values(phe)[i].split(",").map(x=>{const [a,t]=x.split(":");return el("li",{},el("img",{src:`anh/tuong/${a}.webp`,alt:"",width:124,height:124}),t)})));
