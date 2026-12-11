import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalPipe } from '@angular/common';

interface Product { id: number; name: string; category: string; price: number; oldPrice?: number; image: string; gallery?: string[]; detail: string; badge?: string; }
const cdn = 'https://cdn.dummyjson.com/product-images/';
function photo(path: string, n=1) { return cdn + path + '/' + n + '.webp'; }
function art(kind: string): string {
  const shapes: Record<string,string> = {
    monitor: '<rect x="36" y="24" width="248" height="144" rx="8" fill="#263544"/><rect x="44" y="32" width="232" height="128" rx="3" fill="url(#screen)"/><path d="M47 135 Q125 65 210 120 T276 60 V160 H44Z" fill="#61c9d0" opacity=".7"/><path d="M146 168h28v26h-28z" fill="#8798aa"/><rect x="111" y="193" width="98" height="9" rx="4" fill="#475569"/>',
    keyboard: '<g transform="translate(22 66) rotate(-5 138 48)"><rect width="276" height="100" rx="12" fill="#263544"/><g fill="#e1e8f0">'+Array.from({length:5},(_,r)=>Array.from({length:14},(_,c)=>'<rect x="'+(10+c*18)+'" y="'+(10+r*15)+'" width="14" height="11" rx="2"/>').join('')).join('')+'<rect x="88" y="85" width="104" height="8" rx="2" fill="#5ed5ca"/></g>',
    mouse: '<rect x="109" y="37" width="102" height="155" rx="51" fill="#263544"/><path d="M109 97h102M160 38v59" stroke="#71859d" stroke-width="2"/><rect x="154" y="60" width="12" height="26" rx="6" fill="#5ed5ca"/><path d="M127 151q33 28 66 0" fill="none" stroke="#4aa5b7" stroke-width="3"/>',
    router: '<g stroke="#354658" stroke-width="9" stroke-linecap="round"><path d="M70 135V41M130 135V25M190 135V25M250 135V41"/></g><rect x="45" y="131" width="230" height="42" rx="10" fill="#263544"/><rect x="55" y="141" width="210" height="23" rx="4" fill="#354658"/><g fill="#5ed5ca"><circle cx="70" cy="153" r="3"/><circle cx="83" cy="153" r="3"/><circle cx="96" cy="153" r="3"/></g>',
    fallback: '<rect x="90" y="57" width="140" height="110" rx="15" fill="#34495e"/><path d="M116 132l29-30 20 18 20-30 22 42z" fill="#5ed5ca"/>'
  };
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 230"><defs><linearGradient id="screen" x2="1" y2="1"><stop stop-color="#213b78"/><stop offset="1" stop-color="#70d6d1"/></linearGradient></defs><ellipse cx="160" cy="207" rx="110" ry="9" fill="#b9c9d8" opacity=".35"/>'+ (shapes[kind] || shapes["fallback"])+'</svg>');
}
@Component({standalone:true,selector:'app-homepage',imports:[FormsModule,DecimalPipe],templateUrl:'./homepage.component.html',styleUrl:'./homepage.component.css'})
export class HomepageComponent {
  query=''; category='All products'; sort='featured'; onlyFavorites=false; saleOnly=false;
  selected: Product|null=null; imageIndex=0;
  panel: 'cart'|'profile'|'favorites'|null=null;
  cart: Record<number,number>={}; favorites: number[]=[]; displayName='Guest'; profileName='Guest'; message='';
  readonly fallback=art('fallback');
  readonly categories=[{name:'All products',icon:'grid_view'},{name:'Laptops',icon:'laptop_mac'},{name:'Monitors',icon:'desktop_windows'},{name:'Keyboards',icon:'keyboard'},{name:'Mice',icon:'mouse'},{name:'Networking',icon:'router'},{name:'Audio',icon:'headphones'},{name:'Tablets',icon:'tablet_mac'},{name:'Accessories',icon:'devices_other'}];
  readonly products: Product[]=[
    {id:1,name:'MacBook Pro 14″',category:'Laptops',price:749990,oldPrice:819990,image:photo('laptops/apple-macbook-pro-14-inch-space-grey'),gallery:[photo('laptops/apple-macbook-pro-14-inch-space-grey',2),photo('laptops/apple-macbook-pro-14-inch-space-grey',3)],detail:'A premium laptop for work, development and creative projects.',badge:'Popular'},
    {id:2,name:'Dell XPS 13',category:'Laptops',price:479990,image:photo('laptops/new-dell-xps-13-9300-laptop'),gallery:[photo('laptops/new-dell-xps-13-9300-laptop',2),photo('laptops/new-dell-xps-13-9300-laptop',3)],detail:'Compact laptop with a sleek, portable design.',badge:'Featured'},
    {id:3,name:'Studio Display 27″',category:'Monitors',price:89990,oldPrice:109990,image:art('monitor'),detail:'Illustrative 27-inch desktop display concept.',badge:'Sale'},
    {id:4,name:'Mechanical Keyboard',category:'Keyboards',price:24990,image:art('keyboard'),detail:'Illustrative full-size keyboard concept.',badge:'New'},
    {id:5,name:'Precision Wireless Mouse',category:'Mice',price:13990,image:art('mouse'),detail:'Illustrative ergonomic mouse concept.'},
    {id:6,name:'AirPods Max · Silver',category:'Audio',price:219990,oldPrice:249990,image:photo('mobile-accessories/apple-airpods-max-silver'),detail:'Over-ear wireless headphones.',badge:'Sale'},
    {id:7,name:'Wi-Fi 6 Router',category:'Networking',price:34990,image:art('router'),detail:'Illustrative home-network router concept.'},
    {id:8,name:'Galaxy Tab S8 Plus',category:'Tablets',price:239990,image:photo('tablets/samsung-galaxy-tab-s8-plus-grey'),gallery:[photo('tablets/samsung-galaxy-tab-s8-plus-grey',2),photo('tablets/samsung-galaxy-tab-s8-plus-grey',3)],detail:'Android tablet for work and entertainment.'},
    {id:9,name:'Lenovo Yoga 920',category:'Laptops',price:349990,image:photo('laptops/lenovo-yoga-920'),gallery:[photo('laptops/lenovo-yoga-920',2)],detail:'Versatile convertible laptop.'},
    {id:10,name:'Apple AirPods',category:'Audio',price:54990,image:photo('mobile-accessories/apple-airpods'),gallery:[photo('mobile-accessories/apple-airpods',2)],detail:'Compact wireless earphones.'},
    {id:11,name:'HomePod mini',category:'Audio',price:44990,image:photo('mobile-accessories/apple-homepod-mini-cosmic-grey'),detail:'Compact smart speaker.'},
    {id:12,name:'MagSafe Battery Pack',category:'Accessories',price:29990,image:photo('mobile-accessories/apple-magsafe-battery-pack'),gallery:[photo('mobile-accessories/apple-magsafe-battery-pack',2)],detail:'Portable magnetic battery accessory.'}
  ];
  get filtered(){const q=this.query.trim().toLowerCase();const p=this.products.filter(p=>(this.category==='All products'||p.category===this.category)&&(!this.onlyFavorites||this.favorites.includes(p.id))&&(!this.saleOnly||!!p.oldPrice)&&(p.name+' '+p.category+' '+p.detail).toLowerCase().includes(q));if(this.sort==='price-low')p.sort((a,b)=>a.price-b.price);if(this.sort==='price-high')p.sort((a,b)=>b.price-a.price);if(this.sort==='name')p.sort((a,b)=>a.name.localeCompare(b.name));return p;}
  get count(){return Object.values(this.cart).reduce((a,b)=>a+b,0);}
  get total(){return this.products.reduce((sum,p)=>sum+p.price*(this.cart[p.id]||0),0);}
  get images(){return this.selected?[this.selected.image,...(this.selected.gallery||[])]:[];}
  get cartItems(){return this.products.filter(p=>this.cart[p.id]>0);}
  get favoriteItems(){return this.products.filter(p=>this.favorites.includes(p.id));}
  categoryCount(name:string){return name==='All products'?this.products.length:this.products.filter(p=>p.category===name).length;}
  choose(name:string){this.category=name;this.onlyFavorites=false;this.saleOnly=false;}
  reset(){this.choose('All products');this.query='';this.sort='featured';}
  deals(){this.reset();this.saleOnly=true;}
  add(p:Product){this.cart={...this.cart,[p.id]:(this.cart[p.id]||0)+1};this.message=p.name+' added to your basket.';}
  remove(p:Product){this.cart={...this.cart,[p.id]:Math.max(0,(this.cart[p.id]||0)-1)};}
  toggleFavorite(p:Product){this.favorites=this.favorites.includes(p.id)?this.favorites.filter(id=>id!==p.id):[...this.favorites,p.id];}
  openProduct(p:Product){this.panel=null;this.selected=p;this.imageIndex=0;}
  openPanel(panel:'cart'|'profile'|'favorites'){this.selected=null;this.panel=panel;if(panel==='profile')this.profileName=this.displayName;}
  saveProfile(){this.displayName=this.profileName.trim().slice(0,40)||'Guest';this.message='Demo profile updated.';this.panel=null;}
  close(){this.selected=null;this.panel=null;}
  imageError(event:Event){const img=event.target as HTMLImageElement;if(img.src!==this.fallback)img.src=this.fallback;}
  @HostListener('document:keydown.escape') onEscape(){this.close();}
}