
const WA_NUMBER = "919394632725";
const money = n => `₹${n}`;
const menuItems = [
{name:"Double Cheese Melt",type:"veg",cat:"veg",desc:"A rich, generous cheese overload for true cheese lovers.",prices:[120,240,360]},
{name:"Corn Cream Burst",type:"veg",cat:"veg",desc:"Sweet corn, creamy goodness and a golden finish.",prices:[130,260,380]},
{name:"Veggie Supreme",type:"veg",cat:"veg",desc:"A colourful mix of vegetables on a classic base.",prices:[150,280,400]},
{name:"Sabzi Makhani",type:"veg",cat:"veg",desc:"A comforting makhani-inspired veggie favourite.",prices:[150,280,400]},
{name:"Masaledar Paneer",type:"veg",cat:"veg",desc:"Paneer with a bold, desi masala kick.",prices:[160,310,430]},
{name:"Paneer Tikka Flames",type:"veg",cat:"veg",desc:"Smoky paneer tikka meets a hand-stretched crust.",prices:[170,330,450]},
{name:"Makhan Da Paneer",type:"veg",cat:"veg",desc:"Rich, buttery paneer flavour in every bite.",prices:[180,350,480]},
{name:"Mushroom Do Pyaza",type:"veg",cat:"veg",desc:"Mushroom and onion, the classic desi pairing.",prices:[180]},
{name:"Hi-Cheese Mushroom",type:"veg",cat:"veg",desc:"Mushroom with an extra-cheesy finish.",prices:[200]},
{name:"Mushroom Love Paneer",type:"veg",cat:"veg",desc:"A hearty mushroom and paneer combination.",prices:[220]},
{name:"Chicken Classic",type:"nonveg",cat:"nonveg",desc:"A timeless chicken pizza favourite.",prices:[150,280,410]},
{name:"Chicken & Onion",type:"nonveg",cat:"nonveg",desc:"Chicken and onion on a golden crust.",prices:[160,310,430]},
{name:"Keema Murg",type:"nonveg",cat:"nonveg",desc:"A flavour-packed minced chicken favourite.",prices:[170,330,450]},
{name:"Murg Makhani",type:"nonveg",cat:"nonveg",desc:"Buttery makhani flavour, Gemmelli style.",prices:[180,350,480]},
{name:"Forest Chicken",type:"nonveg",cat:"nonveg",desc:"A rich chicken and mushroom-inspired special.",prices:[190]},
{name:"Chicken Tikka Flames",type:"nonveg",cat:"nonveg",desc:"Smoky tikka chicken with a lively finish.",prices:[210]},
{name:"Laziz Chicken",type:"nonveg",cat:"nonveg",desc:"A richly flavoured chicken special.",prices:[230]},
{name:"Hi-Cheese Chicken",type:"nonveg",cat:"nonveg",desc:"Chicken meets an extra-cheesy layer.",prices:[280]},
{name:"Mushroom Love Chicken",type:"nonveg",cat:"nonveg",desc:"A hearty chicken and mushroom pairing.",prices:[280]},
{name:"Cheese & Veggies (2-in-1)",type:"veg",cat:"two",desc:"Two vegetarian favourites, one pizza.",prices:[260,380],labels:["Standard 10″","Family 13″"]},
{name:"Paneer & Veggies (2-in-1)",type:"veg",cat:"two",desc:"Paneer and veggies in a half-and-half pizza.",prices:[280,400],labels:["Standard 10″","Family 13″"]},
{name:"Corn & Mushroom (2-in-1)",type:"veg",cat:"two",desc:"A sweet and savoury pairing.",prices:[300,420],labels:["Standard 10″","Family 13″"]},
{name:"Paneer & Mushroom (2-in-1)",type:"veg",cat:"two",desc:"A rich paneer and mushroom combination.",prices:[350,470],labels:["Standard 10″","Family 13″"]},
{name:"Cheese & Chicken Tikka (2-in-1)",type:"nonveg",cat:"two",desc:"Cheese on one side, tikka chicken on the other.",prices:[360,540],labels:["Standard 10″","Family 13″"]},
{name:"Corn & Chicken Popcorn (2-in-1)",type:"nonveg",cat:"two",desc:"A playful sweet-and-savoury split pizza.",prices:[380,570],labels:["Standard 10″","Family 13″"]},
{name:"Masala Chicken & Fried Chicken (2-in-1)",type:"nonveg",cat:"two",desc:"Two chicken favourites, one big decision solved.",prices:[400,600],labels:["Standard 10″","Family 13″"]},
{name:"Spaghetti Alfredo · Veg",type:"veg",cat:"sides",desc:"Creamy Alfredo-style spaghetti.",prices:[230]},
{name:"Spaghetti Alfredo · Non-Veg",type:"nonveg",cat:"sides",desc:"Creamy spaghetti with a non-veg option.",prices:[250]},
{name:"Spaghetti Tomato Sauce · Veg",type:"veg",cat:"sides",desc:"Spaghetti in a tomato sauce.",prices:[230]},
{name:"Spaghetti Tomato Sauce · Non-Veg",type:"nonveg",cat:"sides",desc:"Spaghetti in tomato sauce with a non-veg option.",prices:[250]},
{name:"Spaghetti Aglio Olio",type:"veg",cat:"sides",desc:"A simple garlic and olive-oil style pasta.",prices:[220]},
{name:"Penne Arrabbiata · Veg",type:"veg",cat:"sides",desc:"Penne with a lively tomato sauce.",prices:[180]},
{name:"Penne Arrabbiata · Non-Veg",type:"nonveg",cat:"sides",desc:"Penne arrabbiata with a non-veg option.",prices:[200]},
{name:"Penne Makhani Sauce · Veg",type:"veg",cat:"sides",desc:"Penne in a makhani-inspired sauce.",prices:[180]},
{name:"Penne Makhani Sauce · Non-Veg",type:"nonveg",cat:"sides",desc:"Penne in a makhani-inspired sauce with a non-veg option.",prices:[200]},
{name:"Penne Cheese Sauce · Veg",type:"veg",cat:"sides",desc:"Comforting, cheesy penne.",prices:[180]},
{name:"Penne Cheese Sauce · Non-Veg",type:"nonveg",cat:"sides",desc:"Cheesy penne with a non-veg option.",prices:[200]},
{name:"Cheese Garlic Bread",type:"veg",cat:"sides",desc:"Toasted garlic bread with cheese.",prices:[120]},
{name:"Paneer Cheese Garlic Bread",type:"veg",cat:"sides",desc:"Paneer and cheese on garlic bread.",prices:[150]},
{name:"Chicken Garlic Bread",type:"nonveg",cat:"sides",desc:"Chicken-topped garlic bread.",prices:[180]},
{name:"Paneer Tikka Burgzza",type:"veg",cat:"fusion",desc:"A fun burger-pizza mash-up.",prices:[120]},
{name:"Chicken Burgzza",type:"nonveg",cat:"fusion",desc:"A chicken-filled Burgzza favourite.",prices:[120]},
{name:"Cheesy Chicken Burgzza",type:"nonveg",cat:"fusion",desc:"Chicken with a cheesy twist.",prices:[170]},
{name:"Veggie Focaccia Sandwich",type:"veg",cat:"fusion",desc:"A veggie sandwich on focaccia.",prices:[120]},
{name:"Chicken Focaccia Sandwich",type:"nonveg",cat:"fusion",desc:"Chicken focaccia sandwich.",prices:[120]},
{name:"Murg Makhani Focaccia Sandwich",type:"nonveg",cat:"fusion",desc:"Makhani-inspired chicken focaccia.",prices:[150]},
{name:"Chicken Burrito Roll",type:"nonveg",cat:"fusion",desc:"A satisfying chicken roll.",prices:[120]},
{name:"Murg Tikka Burrito Roll",type:"nonveg",cat:"fusion",desc:"A tikka chicken burrito roll.",prices:[150]},
{name:"Cheesy Chicken Burrito Roll",type:"nonveg",cat:"fusion",desc:"A cheesy chicken roll.",prices:[170]},
{name:"Burrito Roll",type:"veg",cat:"fusion",desc:"A vegetarian burrito roll.",prices:[120]},
{name:"Paneer Burrito Roll",type:"veg",cat:"fusion",desc:"Paneer wrapped in a burrito roll.",prices:[150]},
{name:"Milk Coffee",type:"veg",cat:"drinks",desc:"A comforting coffee classic.",prices:[50]},
{name:"Cold Coffee",type:"veg",cat:"drinks",desc:"Chilled coffee, smooth and refreshing.",prices:[80]},
{name:"Cappuccino",type:"veg",cat:"drinks",desc:"A classic cappuccino.",prices:[80]},
{name:"Iced Caffe Latte",type:"veg",cat:"drinks",desc:"An iced latte for a cool finish.",prices:[99]}
];
let cart=[];
function wa(text){return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`}
function renderMenu(filter="all"){
 const grid=document.getElementById("menuGrid"); if(!grid)return;
 const items=menuItems.filter(x=>filter==="all"||x.cat===filter||((filter==="veg"||filter==="nonveg")&&x.type===filter));
 grid.innerHTML=items.map((x,i)=>`<article class="menu-card ${x.prices.length===1?"simple":""}" data-item="${x.name.replace(/"/g,"&quot;")}"><div class="menu-card-top"><div><h3>${x.name}</h3><p>${x.desc}</p></div><span class="food-type ${x.type==="nonveg"?"nonveg":""}" title="${x.type==="veg"?"Vegetarian":"Non-vegetarian"}"></span></div><div class="price-row">${x.prices.map((p,j)=>`<div class="price"><small>${x.labels?.[j]||(["Classic 7″","Standard 10″","Family 13″"][j]||"Menu price")}</small><b>${money(p)}</b></div>`).join("")}</div><div class="order-options"><label>Size <select class="item-size">${x.prices.map((p,j)=>`<option value="${j}">${x.labels?.[j]||(["Classic 7″","Standard 10″","Family 13″"][j]||"Menu price")} · ${money(p)}</option>`).join("")}</select></label><label>Qty <select class="item-qty">${[1,2,3,4,5,6].map(n=>`<option>${n}</option>`).join("")}</select></label></div><button class="btn btn-dark menu-add" data-add="${menuItems.indexOf(x)}">＋ Add to WhatsApp Enquiry Order</button></article>`).join("")||'<div class="empty-state">No items in this category.</div>';
 grid.querySelectorAll("[data-add]").forEach(btn=>btn.addEventListener("click",()=>{const card=btn.closest(".menu-card"),item=menuItems[+btn.dataset.add],idx=+(card.querySelector(".item-size")?.value||0),qty=+(card.querySelector(".item-qty")?.value||1),size=item.labels?.[idx]||(["Classic 7″","Standard 10″","Family 13″"][idx]||"Menu price");cart.push(`${item.name} — ${size} — ${money(item.prices[idx])} × ${qty}`);updateCart()}));
}
function addToCart(item,custom=""){let label=item.name+(custom?` (${custom})`:"");cart.push(label);updateCart()}
function updateCart(){const c=document.getElementById("cartCount"),s=document.getElementById("cartSummary");if(!c)return;c.textContent=cart.length?`${cart.length} item${cart.length===1?"":"s"} in your enquiry basket`:"Your enquiry basket is empty";s.textContent=cart.length?cart.join(" · "):"Add a few favourites and we’ll prepare your WhatsApp message."}
document.addEventListener("DOMContentLoaded",()=>{
 const toggle=document.getElementById("menuToggle"),nav=document.getElementById("siteNav");
 if(toggle&&nav)toggle.addEventListener("click",()=>{let open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open))});
 const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
 if(document.getElementById("menuGrid")){renderMenu();document.querySelectorAll(".filter-tab").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter-tab").forEach(t=>t.classList.remove("active"));b.classList.add("active");renderMenu(b.dataset.filter)}));}
 const send=document.getElementById("sendCart");if(send)send.addEventListener("click",()=>{if(!cart.length){alert("Add at least one item to your enquiry basket first.");return}const mode=document.getElementById("orderMode")?.value||"Dine-in";const message=`Hello Gemmelli Pizza! I'd like to enquire about the following items:\n\n${cart.map((x,i)=>`${i+1}. ${x}`).join("\n")}\n\nOrder preference: ${mode}\nPlease confirm availability and the total. Thank you!`;window.open(wa(message),"_blank","noopener")});
 const builder=document.getElementById("builderAdd");if(builder)builder.addEventListener("click",()=>{const a=document.getElementById("sideA").value,b=document.getElementById("sideB").value;cart.push(`Custom Gemmelli 2-in-1: ${a} + ${b}`);updateCart();document.getElementById("menuGrid")?.scrollIntoView({behavior:"smooth",block:"start"});});
 const form=document.getElementById("reservationForm");if(form)form.addEventListener("submit",e=>{e.preventDefault();const name=document.getElementById("guestName").value.trim(),phone=document.getElementById("guestPhone").value.trim(),guests=document.getElementById("guestCount").value,date=document.getElementById("bookingDate").value,time=document.getElementById("bookingTime").value,diet=document.getElementById("diet").value;if(!name||!phone||!date)return;const msg=`Hello Gemmelli Pizza! I'd like to request a table reservation.\nName: ${name}\nPhone: ${phone}\nGuests: ${guests}\nDate: ${date}\nTime: ${time}\nPreference: ${diet}\nPlease confirm availability. Thank you!`;window.open(wa(msg),"_blank","noopener")});
 const dateInput=document.getElementById("bookingDate");if(dateInput){let d=new Date();dateInput.min=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`}
 updateOpenStatus();
});
function updateOpenStatus(){const el=document.getElementById("openStatus");if(!el)return;const now=new Date(),day=now.getDay(),mins=now.getHours()*60+now.getMinutes(),open=day===0?16*60:13*60,close=21*60,isOpen=mins>=open&&mins<close;el.textContent=isOpen?"Open now":"Closed";el.classList.toggle("closed",!isOpen)}
