export function analyze(rgba,width,height,threshold=235){
 if(!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||rgba.length!==width*height*4||!Number.isFinite(threshold)||threshold<0||threshold>255)throw new RangeError("Invalid image or threshold");
 const n=width*height,bins=[0,0,0,0,0],gray=new Float64Array(n);let blank=0,mass=0,mx=0,my=0,edge=0,pairs=0,chroma=0;
 for(let i=0;i<n;i++){
  const k=i*4,a=rgba[k+3]/255,r=rgba[k]*a+255*(1-a),g=rgba[k+1]*a+255*(1-a),b=rgba[k+2]*a+255*(1-a);
  const y=(2126*r+7152*g+722*b)/10000;gray[i]=y;
  bins[Math.min(4,Math.floor(y/51))]++;if(y>=threshold)blank++;
  const w=1-y/255;mass+=w;mx+=w*((i%width+.5)/width);my+=w*((Math.floor(i/width)+.5)/height);
  if(i%width){edge+=Math.abs(y-gray[i-1]);pairs++;}if(i>=width){edge+=Math.abs(y-gray[i-width]);pairs++;}
  chroma+=Math.max(r,g,b)-Math.min(r,g,b);
 }
 const tones=bins.map(v=>v/n),entropy=-tones.reduce((s,p)=>s+(p?p*Math.log(p):0),0)/Math.log(5);
 return {width,height,threshold,tones,entropy:Math.max(0,entropy),blankRatio:blank/n,centroid:mass>1e-8?{x:mx/mass,y:my/mass}:null,edgeContrast:pairs?edge/(pairs*255):0,chroma:chroma/(255*n)};
}

export function compare(a,b){return {blankRatio:b.blankRatio-a.blankRatio,entropy:b.entropy-a.entropy,edgeContrast:b.edgeContrast-a.edgeContrast,centroidShift:a.centroid&&b.centroid?Math.hypot(a.centroid.x-b.centroid.x,a.centroid.y-b.centroid.y):null};}

export function evaluate(m,target=.35,tolerance=.35,weights=[.58,.42]){
 if(![m.entropy,m.blankRatio,target].every(v=>Number.isFinite(v)&&v>=0&&v<=1)||!Number.isFinite(tolerance)||tolerance<=0||!Array.isArray(weights)||weights.length!==2||!weights.every(v=>Number.isFinite(v)&&v>=0)||weights[0]+weights[1]<=0)throw new RangeError("Invalid scoring inputs");
 const tone=m.entropy,blank=Math.max(0,1-Math.abs(m.blankRatio-target)/tolerance);
 return {score:100*(tone*weights[0]+blank*weights[1])/(weights[0]+weights[1]),components:{tone,blank},target,tolerance,weights,interpretation:"Heuristic; not artistic quality."};
}
