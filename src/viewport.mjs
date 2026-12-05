import {fitView,imagePoint,zoomAt,regionFromPoints} from './geometry.mjs';
export function mountViewport({canvas,source,getLayer,mode,onRegion,onZoom}){
 let view=null,fit=null,region=null,gesture=null,preview=null,iw=0,ih=0;
 const size=()=>({w:Math.max(1,canvas.clientWidth),h:Math.max(1,canvas.clientHeight)});
 function paint(){const {w,h}=size(),dpr=Math.min(2,window.devicePixelRatio||1);const pw=Math.round(w*dpr),ph=Math.round(h*dpr);if(canvas.width!==pw)canvas.width=pw;if(canvas.height!==ph)canvas.height=ph;const ctx=canvas.getContext('2d');ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);if(!view)return;const layer=getLayer();ctx.fillStyle='#fff';ctx.fillRect(view.x,view.y,iw*view.scale,ih*view.scale);ctx.drawImage(layer,view.x,view.y,iw*view.scale,ih*view.scale);const r=preview||region;if(r){ctx.fillStyle='rgba(128,190,167,.17)';ctx.strokeStyle='#b4ead1';ctx.lineWidth=1.5;ctx.fillRect(view.x+r.x*view.scale,view.y+r.y*view.scale,r.width*view.scale,r.height*view.scale);ctx.strokeRect(view.x+r.x*view.scale,view.y+r.y*view.scale,r.width*view.scale,r.height*view.scale);}onZoom(view.scale/fit.scale);}
 function reset(){if(!iw)return;const {w,h}=size();fit=fitView(iw,ih,w,h);view={...fit};paint();}
 function load(){iw=source.width;ih=source.height;region=null;preview=null;gesture=null;onRegion(null);reset();}
 function zoom(factor,x,y){if(!view)return;const {w,h}=size();view=zoomAt(view,x??w/2,y??h/2,factor,fit.scale);paint();}
 function point(e){const r=canvas.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
 canvas.addEventListener('wheel',e=>{if(!view)return;e.preventDefault();const p=point(e);zoom(Math.exp(-Math.max(-100,Math.min(100,e.deltaY))*.008),p.x,p.y);},{passive:false});
 canvas.addEventListener('pointerdown',e=>{if(!view||gesture||e.button!==0)return;const p=point(e);gesture={id:e.pointerId,start:p,origin:{...view},kind:mode()};canvas.setPointerCapture(e.pointerId);});
 canvas.addEventListener('pointermove',e=>{if(!gesture||e.pointerId!==gesture.id)return;const p=point(e);if(gesture.kind==='pan'){view.x=gesture.origin.x+p.x-gesture.start.x;view.y=gesture.origin.y+p.y-gesture.start.y;}else{preview=regionFromPoints(imagePoint(view,gesture.start.x,gesture.start.y),imagePoint(view,p.x,p.y),iw,ih);}paint();});
 function finish(e,cancel){if(!gesture||e.pointerId!==gesture.id)return;if(!cancel&&gesture.kind==='select'){const p=point(e);if(Math.hypot(p.x-gesture.start.x,p.y-gesture.start.y)>=3){region=regionFromPoints(imagePoint(view,gesture.start.x,gesture.start.y),imagePoint(view,p.x,p.y),iw,ih);onRegion(region);}}preview=null;gesture=null;paint();}
 canvas.addEventListener('pointerup',e=>finish(e,false));canvas.addEventListener('pointercancel',e=>finish(e,true));canvas.addEventListener('lostpointercapture',e=>finish(e,true));
 canvas.addEventListener('keydown',e=>{if(!view)return;const shifts={ArrowLeft:[-30,0],ArrowRight:[30,0],ArrowUp:[0,-30],ArrowDown:[0,30]};if(shifts[e.key]){e.preventDefault();view.x+=shifts[e.key][0];view.y+=shifts[e.key][1];paint();}else if(['+','=','-'].includes(e.key)){e.preventDefault();zoom(e.key==='-'?.8:1.25);}else if(e.key==='Escape'){clear();}});
 function clear(){region=null;preview=null;onRegion(null);paint();}
 new ResizeObserver(()=>{if(!iw){paint();return;}const {w,h}=size(),next=fitView(iw,ih,w,h);if(!fit||Math.abs(next.scale-fit.scale)>1e-6||Math.abs(next.x-fit.x)>1e-6||Math.abs(next.y-fit.y)>1e-6)reset();else paint();}).observe(canvas);
 return {load,paint,reset,zoom,clear};
}