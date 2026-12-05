export function spatial(rgba,width,height,threshold=235,grid=8){
 if(!Number.isInteger(width)||width<1||!Number.isInteger(height)||height<1||rgba.length!==width*height*4||!Number.isInteger(grid)||grid<1||grid>32||!Number.isFinite(threshold)||threshold<0||threshold>255)throw new RangeError("Invalid spatial input");
 const cols=Math.min(grid,width),rows=Math.min(grid,height),cells=Array.from({length:cols*rows},()=>({count:0,light:0,ink:0,contrast:0,pairs:0})),gray=new Float64Array(width*height),hist=new Uint32Array(256);
 let left=0,right=0,top=0,bottom=0,ink=0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){
  const i=y*width+x,k=i*4,a=rgba[k+3]/255,r=rgba[k]*a+255*(1-a),g=rgba[k+1]*a+255*(1-a),b=rgba[k+2]*a+255*(1-a),l=(2126*r+7152*g+722*b)/10000;
  gray[i]=l;hist[Math.max(0,Math.min(255,Math.round(l)))]++;
  const cell=cells[Math.floor(y*rows/height)*cols+Math.floor(x*cols/width)],dark=1-l/255;
  cell.count++;cell.light+=Number(l>=threshold);cell.ink+=dark;ink+=dark;
  if(x+.5<width/2)left+=dark;else if(x+.5>width/2)right+=dark;else{left+=dark/2;right+=dark/2;}
  if(y+.5<height/2)top+=dark;else if(y+.5>height/2)bottom+=dark;else{top+=dark/2;bottom+=dark/2;}
  if(x){cell.contrast+=Math.abs(l-gray[i-1])/255;cell.pairs++;}
  if(y){cell.contrast+=Math.abs(l-gray[i-width])/255;cell.pairs++;}
 }
 let total=0;for(let i=0;i<256;i++)total+=i*hist[i];
 let best=-1,split=null,count=0,sum=0;const n=width*height;
 for(let t=0;t<255;t++){count+=hist[t];sum+=t*hist[t];if(!count||count===n)continue;const v=(count/n)*(1-count/n)*(sum/count-(total-sum)/(n-count))**2;if(v>best){best=v;split=t;}}
 return {rows,cols,threshold,otsuSplit:split,horizontalBalance:ink>1e-8?1-Math.abs(left-right)/ink:null,verticalBalance:ink>1e-8?1-Math.abs(top-bottom)/ink:null,cells:cells.map(c=>({count:c.count,lightRatio:c.light/c.count,inkDensity:c.ink/c.count,localContrast:c.pairs?c.contrast/c.pairs:0}))};
}
