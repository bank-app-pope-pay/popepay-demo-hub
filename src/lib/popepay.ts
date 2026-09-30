export type Tx = { id: string; type: string; title: string; subtitle: string; amount: number; date: string; bank?: string | undefined; account?: string | undefined; session?: string | undefined; token?: string | undefined; category?: string | undefined };
export type DemoState = { balance: number; savings: number; usd: number; points: number; transactions: Tx[]; lastCheckIn: string; streak: number; spinDate: string; taskClaims: string[]; biometric: boolean; hideOnOpen: boolean; dark: boolean; pin: string; tier: number; notifications: number; dismissedAd: boolean; dismissedTicker: boolean; beneficiaries: { name: string; bank: string; account: string }[] };
export const seed: DemoState = {
 balance: 284550, savings: 520000, usd: 350, points: 1850, lastCheckIn: '', streak: 0, spinDate: '', taskClaims: [], biometric: false, hideOnOpen: false, dark: false, pin: '1234', tier: 2, notifications: 2, dismissedAd: false, dismissedTicker: false,
 beneficiaries: [{name:'Emmanuel P.',bank:'GTCO',account:'0123456789'},{name:'Musa A.',bank:'Access Bank',account:'1023456789'},{name:'Chioma K.',bank:'Kuda',account:'2023456789'}],
 transactions: [
 {id:'PP-TRX-2026-981249',type:'out',title:'Emmanuel P.',subtitle:'Transfer · GTCO',amount:-15000,date:'2026-09-29T09:24:00',bank:'GTCO',account:'0123456789',category:'Transfers'},
 {id:'PP-TRX-2026-672314',type:'in',title:'Salary payment',subtitle:'Credit · Access Bank',amount:185000,date:'2026-09-28T14:10:00',bank:'Access Bank',category:'Income'},
 {id:'PP-TRX-2026-562193',type:'out',title:'MTN Airtime',subtitle:'Airtime · 08031234567',amount:-2000,date:'2026-09-27T10:30:00',category:'Airtime & Data'},
 {id:'PP-TRX-2026-442983',type:'out',title:'Shoprite Lagos',subtitle:'Card payment',amount:-38500,date:'2026-09-26T17:05:00',category:'Food & Groceries'},
 {id:'PP-TRX-2026-312005',type:'reward',title:'PopePoints bonus',subtitle:'Daily reward',amount:50,date:'2026-09-25T08:20:00',category:'Rewards'}]
};
export const naira = (v:number) => '₦'+Math.abs(v).toLocaleString('en-NG',{minimumFractionDigits:2,maximumFractionDigits:2});
export const shortNaira = (v:number) => '₦'+Math.abs(v).toLocaleString('en-NG');
export const todayKey = () => new Date().toLocaleDateString('en-CA');
export const makeTx = (type:string,title:string,subtitle:string,amount:number,bank?:string,account?:string,category?:string,token?:string):Tx => ({id:`PP-TRX-${new Date().getFullYear()}-${Math.floor(100000+Math.random()*900000)}`,type,title,subtitle,amount,date:new Date().toISOString(),bank,account,category,token,session:Array.from({length:30},()=>Math.floor(Math.random()*10)).join('')});
export function loadState():DemoState { try { const raw=localStorage.getItem('popepay-demo-v1'); return raw ? {...seed,...JSON.parse(raw)} : seed; } catch { return seed; } }
