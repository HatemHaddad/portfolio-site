(function(){const t=document.querySelector('[data-theme-toggle]');const r=document.documentElement;let d=r.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');r.setAttribute('data-theme',d);function setIcon(){if(!t)return;t.innerHTML=d==='dark'?'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>':'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';}
setIcon();t&&t.addEventListener('click',()=>{d=d==='dark'?'light':'dark';r.setAttribute('data-theme',d);setIcon();});})();
const $=id=>document.getElementById(id);
const usd=(v,dec=2)=>v==null?'—':'$'+parseFloat(v).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec});
const pct=(v,dec=2)=>v==null?'—':(parseFloat(v)>=0?'+':'')+(parseFloat(v)*100).toFixed(dec)+'%';
const num=(v,dec=3)=>v==null?'—':parseFloat(v).toFixed(dec);
const shr=v=>v==null?'—':parseFloat(v).toFixed(4);
function cc(v,p='kpi-pos',n='kpi-neg'){if(v==null)return'';return parseFloat(v)>=0?p:n;}
async function loadData(){const res=await fetch('site_data.json?t='+Date.now());if(!res.ok)throw new Error('HTTP '+res.status);return res.json();}
function renderSnapshot(s){
  $('last-updated').textContent='Updated: '+s.run_at;
  $('hero-total-val').textContent=usd(s.total_curr_val);
  const re=$('hero-total-return');re.textContent=pct(s.total_return);re.className='hero-return '+(s.total_return>=0?'kpi-pos':'kpi-neg');
  $('hero-total-profit').textContent=(s.total_profit>=0?'+':'')+usd(s.total_profit)+' P&L';
  $('kpi-tqqq-val').textContent=usd(s.curr_val_tqqq);
  $('kpi-tqqq-alloc').textContent=(s.alloc_tqqq*100).toFixed(1)+'% of portfolio';
  $('kpi-agg-val').textContent=usd(s.curr_val_agg);
  $('kpi-agg-alloc').textContent=(s.alloc_agg*100).toFixed(1)+'% of portfolio';
  const sh=$('kpi-sharpe');sh.textContent=num(s.sharpe);sh.className='kpi-value '+cc(s.sharpe);
  $('kpi-dd').textContent=pct(s.max_drawdown);
  const so=$('kpi-sortino');so.textContent=num(s.sortino);so.className='kpi-value '+cc(s.sortino);
  const ca=$('kpi-calmar');ca.textContent=num(s.calmar);ca.className='kpi-value '+cc(s.calmar);
}
function renderSignal(s){
  const action=s.quarter_action;
  $('signal-card').className='signal-card '+action.toLowerCase();
  const badge=$('signal-badge');badge.className='signal-badge '+action.toLowerCase();badge.textContent=action;
  $('sig-baseline').textContent=usd(s.quarter_baseline_price);
  $('sig-start-val').textContent=usd(s.quarter_start_value);
  $('sig-curr-val').textContent=usd(s.curr_val_tqqq);
  $('sig-target').textContent=usd(s.quarter_target_value);
  const pe=$('sig-perf');pe.textContent=pct(s.quarter_perf);pe.className='signal-stat-val '+(s.quarter_perf>=0?'td-pos':'td-neg');
  $('sig-gap').textContent=usd(Math.abs(s.quarter_gap));
  const act=$('signal-action');act.className='signal-action '+action.toLowerCase();
  if(action==='BUY')act.textContent='🔴 BUY — Purchase $'+Math.abs(s.quarter_gap).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' of TQQQ (~'+(s.shares_to_trade?.toFixed(2)??'—')+' shares @ $'+(s.price_tqqq?.toFixed(2)??'—')+')';
  else if(action==='SELL')act.textContent='🟢 SELL — Sell $'+Math.abs(s.quarter_gap).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+' of TQQQ (~'+(s.shares_to_trade?.toFixed(2)??'—')+' shares @ $'+(s.price_tqqq?.toFixed(2)??'—')+')';
  else act.textContent='🟡 HOLD — No rebalance needed';
}
function renderHoldings(s){
  $('h-tqqq-shares').textContent=shr(s.shares_tqqq);$('h-tqqq-buy').textContent=usd(s.buy_price_tqqq);$('h-tqqq-curr').textContent=usd(s.price_tqqq);
  $('h-tqqq-cost').textContent=usd(s.buy_val_tqqq);$('h-tqqq-mktval').textContent=usd(s.curr_val_tqqq);
  const tp=$('h-tqqq-pnl');tp.textContent=(s.profit_tqqq>=0?'+':'')+usd(s.profit_tqqq);tp.className='hstat-val '+(s.profit_tqqq>=0?'kpi-pos':'kpi-neg');
  const tr=$('h-tqqq-ret');tr.textContent=pct(s.return_tqqq);tr.className='hstat-val '+(s.return_tqqq>=0?'kpi-pos':'kpi-neg');
  $('h-tqqq-alloc2').textContent=(s.alloc_tqqq*100).toFixed(2)+'%';
  $('h-agg-shares').textContent=shr(s.shares_agg);$('h-agg-buy').textContent=usd(s.buy_price_agg);$('h-agg-curr').textContent=usd(s.price_agg);
  $('h-agg-cost').textContent=usd(s.buy_val_agg);$('h-agg-mktval').textContent=usd(s.curr_val_agg);
  const ap=$('h-agg-pnl');ap.textContent=(s.profit_agg>=0?'+':'')+usd(s.profit_agg);ap.className='hstat-val '+(s.profit_agg>=0?'kpi-pos':'kpi-neg');
  const ar=$('h-agg-ret');ar.textContent=pct(s.return_agg);ar.className='hstat-val '+(s.return_agg>=0?'kpi-pos':'kpi-neg');
  $('h-agg-alloc2').textContent=(s.alloc_agg*100).toFixed(2)+'%';
}
function renderTable(signals){
  const tbody=$('signal-tbody');
  const recent=[...signals].reverse().slice(0,50);
  tbody.innerHTML=recent.map(s=>{
    const cls=s.action.toLowerCase();
    return`<tr><td>${s.datetime}</td><td style="text-align:center"><span class="action-badge ${cls}">${s.action}</span></td><td>${usd(s.price_tqqq)}</td><td class="${s.quarter_perf>=0?'td-pos':'td-neg'}">${pct(s.quarter_perf)}</td><td class="${s.gap<0?'td-pos':'td-neg'}">${usd(Math.abs(s.gap))}</td><td>${s.shares_to_trade!=null?s.shares_to_trade.toFixed(2):'—'}</td></tr>`;
  }).join('');
}
function getCSSVar(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim();}
function buildCharts(h){
  const tc=getCSSVar('--color-text-muted'),bc=getCSSVar('--color-border'),sc=getCSSVar('--color-surface');
  const ax={ticks:{color:tc,font:{size:11},maxRotation:0},grid:{color:bc,lineWidth:0.5}};
  const tt={backgroundColor:sc,borderColor:bc,borderWidth:1,titleColor:getCSSVar('--color-text'),bodyColor:tc,padding:10};
  const ld=(label,data,color,w=2)=>({label,data,borderColor:color,backgroundColor:'transparent',borderWidth:w,pointRadius:2,pointHoverRadius:5,tension:0.3});
  new Chart($('chart-value').getContext('2d'),{type:'line',data:{labels:h.total_value.map(d=>d.date),datasets:[ld('Total',h.total_value.map(d=>d.value),'#818cf8',2.5),ld('TQQQ',h.tqqq_value.map(d=>d.value),'#6366f1',1.5),ld('AGG',h.agg_value.map(d=>d.value),'#38bdf8',1.5)]},options:{responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{display:true,position:'top',align:'end',labels:{color:tc,font:{size:11},boxWidth:12,padding:12}},tooltip:{...tt,callbacks:{label:c=>` ${c.dataset.label}: $${parseFloat(c.raw).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`}}},scales:{x:{...ax,ticks:{...ax.ticks,maxTicksLimit:10}},y:{...ax,ticks:{...ax.ticks,callback:v=>'$'+Number(v).toLocaleString('en-US',{notation:'compact'})}}}}});
  const pd=h.total_profit.map(d=>d.value);
  new Chart($('chart-pnl').getContext('2d'),{type:'bar',data:{labels:h.total_profit.map(d=>d.date),datasets:[{label:'P&L',data:pd,backgroundColor:pd.map(v=>v>=0?'rgba(52,211,153,0.7)':'rgba(248,113,113,0.7)'),borderRadius:4,borderSkipped:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{...tt,callbacks:{label:c=>` P&L: ${c.raw>=0?'+':''}$${Math.abs(c.raw).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})}`}}},scales:{x:{...ax,ticks:{...ax.ticks,maxTicksLimit:10}},y:{...ax,ticks:{...ax.ticks,callback:v=>'$'+Number(v).toLocaleString('en-US',{notation:'compact'})}}}}});
  new Chart($('chart-ratios').getContext('2d'),{type:'line',data:{labels:h.sharpe.map(d=>d.date),datasets:[ld('Sharpe',h.sharpe.map(d=>d.value),'#818cf8'),ld('Sortino',h.sortino.map(d=>d.value),'#34d399'),ld('Calmar',h.calmar.map(d=>d.value),'#fbbf24')]},options:{responsive:true,maintainAspectRatio:false,interaction:{mode:'index',intersect:false},plugins:{legend:{display:true,position:'top',align:'end',labels:{color:tc,font:{size:11},boxWidth:12,padding:10}},tooltip:{...tt,callbacks:{label:c=>` ${c.dataset.label}: ${parseFloat(c.raw).toFixed(3)}`}}},scales:{x:{...ax,ticks:{...ax.ticks,maxTicksLimit:8}},y:{...ax}}}});
  const qd=h.quarter_perf.map(d=>d.value*100);
  new Chart($('chart-quarter').getContext('2d'),{type:'bar',data:{labels:h.quarter_perf.map(d=>d.date),datasets:[{label:'Quarter Perf %',data:qd,backgroundColor:qd.map(v=>v>=9?'rgba(52,211,153,0.7)':v>=0?'rgba(251,191,36,0.7)':'rgba(248,113,113,0.7)'),borderRadius:4,borderSkipped:false},{label:'9% Target',data:qd.map(()=>9),borderColor:'rgba(248,113,113,0.6)',borderWidth:2,borderDash:[6,4],type:'line',pointRadius:0,fill:false}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:true,position:'top',align:'end',labels:{color:tc,font:{size:11},boxWidth:12,padding:10}},tooltip:{...tt,callbacks:{label:c=>` ${c.dataset.label}: ${parseFloat(c.raw).toFixed(2)}%`}}},scales:{x:{...ax,ticks:{...ax.ticks,maxTicksLimit:14}},y:{...ax,ticks:{...ax.ticks,callback:v=>v+'%'}}}}});
}
async function init(){
  try{
    const data=await loadData();
    if(data.error){$('loading-state').classList.add('hidden');$('error-state').classList.remove('hidden');$('error-msg').textContent=data.error;return;}
    renderSnapshot(data.snapshot);renderSignal(data.snapshot);renderHoldings(data.snapshot);renderTable(data.signals);buildCharts(data.history);
    $('loading-state').classList.add('hidden');$('dashboard').classList.remove('hidden');
  }catch(e){
    $('loading-state').classList.add('hidden');$('error-state').classList.remove('hidden');
    $('error-msg').textContent='Could not load site_data.json. Run export_site.py first. Error: '+e.message;
  }
}
init();
