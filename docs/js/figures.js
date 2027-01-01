/* 端点效应授课稿 — 5 张矢量图（SVG 动态生成）
   每张图定义在 window.FIGURES 下，renderFigures() 注入到对应 <div class="figure" data-fig="id"> */
(function(){
  const NS='http://www.w3.org/2000/svg';
  const W=760,H=340,PAD=46;

  function svgRoot(id,w,h){
    const s=document.createElementNS(NS,'svg');
    s.setAttribute('viewBox',`0 0 ${w} ${h}`);
    s.setAttribute('width',w); s.setAttribute('height',h);
    s.setAttribute('role','img'); s.setAttribute('aria-label',id);
    return s;
  }
  function el(tag,attrs,parent){
    const e=document.createElementNS(NS,tag);
    for(const k in attrs) e.setAttribute(k,attrs[k]);
    if(parent) parent.appendChild(e);
    return e;
  }
  // 坐标映射：数学坐标 -> svg 坐标
  function mapper(xmin,xmax,ymin,ymax){
    const sx=(W-2*PAD)/(xmax-xmin), sy=(H-2*PAD)/(ymax-ymin);
    return {
      X:x=>PAD+(x-xmin)*sx,
      Y:y=>H-PAD-(y-ymin)*sy,
      X0:PAD+ (0-xmin)*sx,
      Y0:H-PAD-(0-ymin)*sy
    };
  }
  function axis(svg,m,xmax,ymax){
    // x 轴
    el('line',{x1:PAD,y1:m.Y0,x2:W-PAD,y2:m.Y0,stroke:'#374151','stroke-width':1.4},svg);
    // y 轴
    el('line',{x1:m.X0,y1:PAD,x2:m.X0,y2:H-PAD,stroke:'#374151','stroke-width':1.4},svg);
    // 箭头
    el('polygon',{points:`${W-PAD},${m.Y0} ${W-PAD-9},${m.Y0-4} ${W-PAD-9},${m.Y0+4}`,fill:'#374151'},svg);
    el('polygon',{points:`${m.X0},${PAD} ${m.X0-4},${PAD+9} ${m.X0+4},${PAD+9}`,fill:'#374151'},svg);
    // 原点 O
    el('text',{x:m.X0-14,y:m.Y0+18,'font-size':14,fill:'#374151'},svg).textContent='O';
    // 轴标签
    el('text',{x:W-PAD-2,y:m.Y0-8,'font-size':13,fill:'#6b7280','text-anchor':'end'},svg).textContent='x';
    el('text',{x:m.X0+8,y:PAD+4,'font-size':13,fill:'#6b7280'},svg).textContent='y';
  }
  function ticks(svg,m,xticks,yticks){
    xticks.forEach(t=>{
      if(t===0)return;
      const x=m.X(t);
      el('line',{x1:x,y1:m.Y0-3,x2:x,y2:m.Y0+3,stroke:'#6b7280'},svg);
      el('text',{x:x,y:m.Y0+16,'font-size':12,fill:'#6b7280','text-anchor':'middle'},svg).textContent=t;
    });
    yticks.forEach(t=>{
      if(t===0)return;
      const y=m.Y(t);
      el('line',{x1:m.X0-3,y1:y,x2:m.X0+3,y2:y,stroke:'#6b7280'},svg);
      el('text',{x:m.X0-8,y:y+4,'font-size':12,fill:'#6b7280','text-anchor':'end'},svg).textContent=t;
    });
  }
  function poly(svg,fn,m,x0,x1,n){
    let d='';
    for(let i=0;i<=n;i++){
      const x=x0+(x1-x0)*i/n;
      const y=fn(x);
      d+=(i===0?'M':'L')+m.X(x).toFixed(1)+','+m.Y(y).toFixed(1)+' ';
    }
    el('path',{d,fill:'none','stroke-width':2.2},svg).setAttribute('id','__curve');
  }
  function label(svg,text,x,y,color,size){
    el('text',{x,y,'font-size':size||12,fill:color||'#374151','font-weight':'600'},svg).textContent=text;
  }
  function legend(svg,items,x,y){
    let ly=y;
    const g=el('g',{},svg);
    el('rect',{x:x-8,y:ly-14,width:210,height:items.length*20+8,fill:'#fff',stroke:'#e5e7eb',rx:6},g);
    items.forEach(it=>{
      const yy=ly+it.i*20;
      el('line',{x1:x,y1:yy-4,x2:x+26,y2:yy-4,stroke:it.c,'stroke-width':2.4,'stroke-dasharray':it.dash||'none'},g);
      el('text',{x:x+34,y:yy,'font-size':12,fill:'#374151'},g).textContent=it.t;
      ly=yy+4;
    });
  }

  const FIGS={};

  // 图1 端点效应原理
  FIGS.fig1=function(host){
    const svg=svgRoot('fig1',W,H);
    const m=mapper(0,3,-1,2);
    axis(svg,m,3,2); ticks(svg,m,[1,2,3],[-1,1,2]);
    // 实线 f'(0)>=0
    const c1=el('path',{d:'',stroke:'#10b981','stroke-width':2.6},svg);
    poly(svg,x=>0.9*x,m,0,3,40); c1.setAttribute('d',c1.getAttribute('d'));
    // 红色虚线 f'(0)<0
    const c2=el('path',{d:'',stroke:'#f43f5e','stroke-width':2.2,'stroke-dasharray':'7 5'},svg);
    const p2=poly(svg,x=>-0.7*x,m,0,1.6,30); p2.setAttribute('stroke','#f43f5e');
    p2.setAttribute('stroke-dasharray','7 5');
    // 端点
    el('circle',{cx:m.X(0),cy:m.Y(0),r:4,fill:'#2563eb'},svg);
    label(svg,'端点 (0,0)',m.X(0)+6,m.Y(0)-8,'#2563eb',12);
    label(svg,'y = 0',W-PAD-30,m.Y0+16,'#6b7280',12);
    legend(svg,[{t:"f'(0) ≥ 0 符合题意",c:'#10b981',i:0},{t:"f'(0) < 0 出现负值",c:'#f43f5e',dash:'7 5',i:1}],W-250,PAD+10);
    host.appendChild(svg);
  };

  // 图2 逐层求导联动
  FIGS.fig2=function(host){
    const svg=svgRoot('fig2',W,H);
    const m=mapper(0,2.5,-1,2.5);
    axis(svg,m,2.5,2.5); ticks(svg,m,[1,2],[-1,1,2]);
    // 原函数 f=x^2/4
    el('path',{d:poly(svg,x=>x*x/4,m,0,2.4,50).getAttribute('d'),stroke:'#2563eb','stroke-width':2.4,fill:'none'},svg).removeAttribute('fill');
    // 一阶导 f'=x/2
    el('path',{d:poly(svg,x=>x/2,m,0,2.4,30).getAttribute('d'),stroke:'#f97316','stroke-width':2.2,'stroke-dasharray':'8 5',fill:'none'},svg);
    // 二阶导 f''=1/2 水平虚线
    el('path',{d:poly(svg,x=>0.5,m,0,2.4,10).getAttribute('d'),stroke:'#7c3aed','stroke-width':2,'stroke-dasharray':'3 4',fill:'none'},svg);
    // 端点标记
    el('circle',{cx:m.X(0),cy:m.Y(0),r:4,fill:'#1d4ed8'},svg);
    label(svg,"f(0)=0",m.X(0)+6,m.Y(0)+16,'#1d4ed8',11);
    label(svg,"f'(0)=0",m.X(0)+34,m.Y(0.5)-4,'#7c3aed',11);
    label(svg,"f''(0)≥0",m.X(0)+6,m.Y(1.1)+0,'#7c3aed',11);
    legend(svg,[{t:'原函数 f(x)',c:'#2563eb',i:0},{t:'一阶导 f\u2032(x)',c:'#f97316',dash:'8 5',i:1},{t:'二阶导 f\u2033(x)',c:'#7c3aed',dash:'3 4',i:2}],W-230,PAD+10);
    host.appendChild(svg);
  };

  // 图3 例1 临界 g(x)=(1+x/2)ln(1+x)-x
  FIGS.fig3=function(host){
    const svg=svgRoot('fig3',W,H);
    const m=mapper(0,2.5,-1,4);
    axis(svg,m,2.5,4); ticks(svg,m,[1,1.5,2,2.5],[1,2,3],[-0.5,0.5]);
    const g=x=>(1+x/2)*Math.log(1+x)-x;
    const gp=x=>Math.log(1+x/2)-Math.log(1+x)+0.5;
    el('path',{d:poly(svg,g,m,0,2.5,80).getAttribute('d'),stroke:'#10b981','stroke-width':2.4,fill:'none'},svg);
    el('path',{d:poly(svg,gp,m,0,2.5,80).getAttribute('d'),stroke:'#f97316','stroke-width':1.8,'stroke-dasharray':'6 4',fill:'none'},svg);
    el('circle',{cx:m.X(0),cy:m.Y(0),r:4,fill:'#1d4ed8'},svg);
    label(svg,"g(0)=0，g'(0)=0",m.X(0)+8,m.Y(0)-8,'#1d4ed8',11);
    label(svg,'g(x) 单调递增',m.X(1.4),m.Y(2.6),'#047857',12);
    legend(svg,[{t:'g(x)（临界）',c:'#10b981',i:0},{t:"g'(x)",c:'#f97316',dash:'6 4',i:1}],W-230,PAD+10);
    host.appendChild(svg);
  };

  // 图4 例2 临界 g(x)=(4x-2x^2)ln x+1-x^2
  FIGS.fig4=function(host){
    const svg=svgRoot('fig4',W,H);
    const m=mapper(1,3,-4,1);
    axis(svg,m,3,1); ticks(svg,m,[1.5,2,2.5,3],[-3,-2,-1]);
    const g=x=>(4*x-2*x*x)*Math.log(x)+1-x*x;
    const gp=x=>(4-4*x)*Math.log(x)+4-4*x;
    el('path',{d:poly(svg,g,m,1,3,80).getAttribute('d'),stroke:'#f43f5e','stroke-width':2.4,fill:'none'},svg);
    el('path',{d:poly(svg,gp,m,1,3,80).getAttribute('d'),stroke:'#f97316','stroke-width':1.8,'stroke-dasharray':'6 4',fill:'none'},svg);
    el('circle',{cx:m.X(1),cy:m.Y(0),r:4,fill:'#1d4ed8'},svg);
    label(svg,"g(1)=0，g'(1)=0",m.X(1)+8,m.Y(0)-8,'#1d4ed8',11);
    label(svg,'g(x) 单调递减',m.X(1.6),m.Y(-2.2),'#be123c',12);
    legend(svg,[{t:'g(x)（临界）',c:'#f43f5e',i:0},{t:"g'(x)",c:'#f97316',dash:'6 4',i:1}],W-230,PAD+10);
    host.appendChild(svg);
  };

  // 图5 作业 f(x)=sin x/(2+cos x) 与 y=x/3
  FIGS.fig5=function(host){
    const svg=svgRoot('fig5',W,H);
    const m=mapper(0,9,-0.8,0.8);
    axis(svg,m,9,0.8); ticks(svg,m,[1,2,3,4,5,6,7,8,9],[-0.4,0.4]);
    const f=x=>Math.sin(x)/(2+Math.cos(x));
    const L=x=>x/3;
    el('path',{d:poly(svg,f,m,0,9,120).getAttribute('d'),stroke:'#2563eb','stroke-width':2.4,fill:'none'},svg);
    el('path',{d:poly(svg,L,m,0,9,10).getAttribute('d'),stroke:'#9ca3af','stroke-width':2,'stroke-dasharray':'7 5',fill:'none'},svg);
    el('circle',{cx:m.X(0),cy:m.Y(0),r:4,fill:'#1d4ed8'},svg);
    label(svg,"f(0)=0，f'(0)=1/3",m.X(0.2),m.Y(0.18),'#1d4ed8',11);
    label(svg,'y = x/3（临界直线）',m.X(5.6),m.Y(0.55),'#6b7280',11);
    legend(svg,[{t:'f(x)=sinx/(2+cosx)',c:'#2563eb',i:0},{t:'y = x/3（临界）',c:'#9ca3af',dash:'7 5',i:1}],W-250,PAD+10);
    host.appendChild(svg);
  };

  window.renderFigures=function(){
    document.querySelectorAll('.figure').forEach(box=>{
      const id=box.getAttribute('data-fig');
      if(FIGS[id]) FIGS[id](box);
    });
  };
  if(document.readyState!=='loading') window.renderFigures();
  else document.addEventListener('DOMContentLoaded',window.renderFigures);
})();
