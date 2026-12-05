export function fitView(iw,ih,w,h){const scale=Math.min(w/iw,h/ih);return {scale,x:(w-iw*scale)/2,y:(h-ih*scale)/2};}

export function imagePoint(view,x,y){return {x:(x-view.x)/view.scale,y:(y-view.y)/view.scale};}

export function zoomAt(view,x,y,factor,fitScale){const scale=Math.max(fitScale*.25,Math.min(fitScale*16,view.scale*factor)),p=imagePoint(view,x,y);return {scale,x:x-p.x*scale,y:y-p.y*scale};}

export function regionFromPoints(a,b,w,h){const clamp=(n,hi)=>Math.max(0,Math.min(hi,n));const x=clamp(Math.floor(Math.min(a.x,b.x)),w),y=clamp(Math.floor(Math.min(a.y,b.y)),h),x1=clamp(Math.ceil(Math.max(a.x,b.x)),w),y1=clamp(Math.ceil(Math.max(a.y,b.y)),h);return x1>x&&y1>y?{x,y,width:x1-x,height:y1-y}:null;}

export function cropPixels(rgba,w,h,r){if(!r||![r.x,r.y,r.width,r.height].every(Number.isInteger)||r.x<0||r.y<0||r.width<1||r.height<1||r.x+r.width>w||r.y+r.height>h||rgba.length!==w*h*4)throw new RangeError("Invalid crop");const result=new Uint8ClampedArray(r.width*r.height*4);for(let y=0;y<r.height;y++){const start=((r.y+y)*w+r.x)*4;result.set(rgba.subarray(start,start+r.width*4),y*r.width*4);}return result;}
