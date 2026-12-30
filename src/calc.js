export const num=v=>Math.max(0,Number(v)||0);
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
export const auto=i=>num(i.qty)*num(i.price);
export const subtotal=i=>i.mode==='manual'?num(i.final):auto(i);
export const labels={Chicken:'Chicken',Sauces:'Sauces',Fuel:'Fuel',Drinks:'Drinks',Bread:'Bread',Sides:'Vegetables and sides',Cooking:'Cooking ingredients',Supplies:'Disposable supplies',Custom:'Custom items'};
export const groups=items=>Object.keys(labels).map(g=>[labels[g],sum(items.filter(i=>(labels[i.group]?i.group:'Custom')===g),subtotal)]);
export const split=(total,n)=>{if(!n)return[];const c=Math.round(num(total)*100),b=Math.floor(c/n);return Array.from({length:n},(_,i)=>(b+(i<c%n?1:0))/100)};
export const status=p=>num(p.paid)>=num(p.expected)&&num(p.paid)>0?'Paid':num(p.paid)>0?'Partial':'Unpaid';
export function totals(d){
 const expected=sum(d.people,p=>num(p.expected)),collected=sum(d.people,p=>num(p.paid));
 const outstanding=sum(d.people,p=>Math.max(0,num(p.expected)-num(p.paid)));
 const shopping=sum(d.items.filter(i=>i.bought),subtotal),other=sum(d.expenses,e=>num(e.amount));
 const spent=shopping+other;
 return{expected,collected,outstanding,shopping,other,spent,balance:collected-spent,perPerson:d.people.length?spent/d.people.length:0,estimate:sum(d.items,subtotal),grand:sum(d.items,subtotal)+other};
}
const item=(name,unit,group)=>({id:name,name,unit,group,qty:0,price:0,note:'',bought:false});
export const fresh=()=>({name:'My BBQ',date:'',currency:'৳',theme:'dark',coalRate:0.5,people:[],expenses:[],notes:[],items:[
 item('Chicken','kg','Chicken'),item('BBQ sauce','bottles','Sauces'),item('Mayonnaise','packets','Sauces'),item('Coal','kg','Fuel'),item('Coke','litres','Drinks'),item('Porota','pieces','Bread'),item('Butter naan','pieces','Bread'),item('Potato for fries','kg','Sides'),item('Cucumber','kg','Sides'),item('Masala','packets','Cooking'),item('Cooking oil','litres','Cooking'),item('Disposable plates','pieces','Supplies')]});
export function clean(x){
 if(!x||!['people','items','expenses','notes'].every(k=>Array.isArray(x[k])&&x[k].every(r=>r&&typeof r==='object')))throw new Error('Not a BBQ Master backup');
 return{...fresh(),...x};
}
