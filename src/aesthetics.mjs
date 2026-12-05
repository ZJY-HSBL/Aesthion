export function defaultProfile(){return {weights:{tone:35,light:30,balance:20,contrast:15},lightTarget:.35,lightTolerance:.35,contrastTarget:.12,contrastTolerance:.12,outlierThreshold:.25};}

export function validateProfile(p){
 const keys=['tone','light','balance','contrast'];if(!p||!p.weights||!keys.every(k=>Number.isFinite(p.weights[k])&&p.weights[k]>=0&&p.weights[k]<=100)||!keys.some(k=>p.weights[k]>0))throw new RangeError('Weights must be 0–100, with at least one positive weight.');
 for(const k of ['lightTarget','contrastTarget','outlierThreshold'])if(!Number.isFinite(p[k])||p[k]<0||p[k]>1)throw new RangeError('Invalid profile parameter: '+k);
 for(const k of ['lightTolerance','contrastTolerance'])if(!Number.isFinite(p[k])||p[k]<=0||p[k]>1)throw new RangeError('Invalid profile parameter: '+k);
 if(p.outlierThreshold<=0)throw new RangeError('Outlier threshold must be positive.');
 return {weights:Object.fromEntries(keys.map(k=>[k,p.weights[k]])),lightTarget:p.lightTarget,lightTolerance:p.lightTolerance,contrastTarget:p.contrastTarget,contrastTolerance:p.contrastTolerance,outlierThreshold:p.outlierThreshold};
}

export function scoreProfile(m,s,profile=defaultProfile()){
 const p=validateProfile(profile),unit=v=>Number.isFinite(v)&&v>=-1e-10&&v<=1+1e-10?Math.max(0,Math.min(1,v)):null;
 const fit=(v,target,tolerance)=>v===null?null:Math.max(0,1-Math.abs(v-target)/tolerance);
 const h=unit(s?.horizontalBalance),v=unit(s?.verticalBalance);
 const values={tone:unit(m?.entropy),light:fit(unit(m?.blankRatio),p.lightTarget,p.lightTolerance),balance:h===null||v===null?null:(h+v)/2,contrast:fit(unit(m?.edgeContrast),p.contrastTarget,p.contrastTolerance)};
 const total=Object.keys(values).reduce((sum,k)=>sum+(values[k]===null?0:p.weights[k]),0);
 const components=Object.keys(values).map(key=>({key,value:values[key],configuredWeight:p.weights[key],effectiveWeight:total&&values[key]!==null?p.weights[key]/total:0,points:total&&values[key]!==null?100*values[key]*p.weights[key]/total:0}));
 return {score:total?components.reduce((sum,c)=>sum+c.points,0):null,components,profile:p,interpretation:'Configurable visual heuristic; not artistic value.'};
}

export function detectOutliers(s,threshold=.25){
 if(!s||!Number.isInteger(s.rows)||!Number.isInteger(s.cols)||s.rows<1||s.cols<1||s.cells.length!==s.rows*s.cols||!Number.isFinite(threshold)||threshold<=0||threshold>1)throw new RangeError('Invalid spatial diagnostic inputs');
 const keys=['inkDensity','localContrast'];const median=a=>{const sorted=[...a].sort((x,y)=>x-y),n=sorted.length;return n%2?sorted[(n-1)/2]:(sorted[n/2-1]+sorted[n/2])/2;};
 return s.cells.map((cell,index)=>{const row=Math.floor(index/s.cols),col=index%s.cols,neighbors=[];for(let y=Math.max(0,row-1);y<=Math.min(s.rows-1,row+1);y++)for(let x=Math.max(0,col-1);x<=Math.min(s.cols-1,col+1);x++)if(y!==row||x!==col)neighbors.push(s.cells[y*s.cols+x]);
 const deviations=neighbors.length>=3?keys.map(key=>({key,observed:cell[key],baseline:median(neighbors.map(n=>n[key]))})).map(d=>({...d,delta:d.observed-d.baseline})):[];const magnitude=deviations.reduce((max,d)=>Math.max(max,Math.abs(d.delta)),0);
 return {index,row,col,neighborCount:neighbors.length,magnitude,flagged:deviations.length>0&&magnitude>=threshold,deviations};});
}

export function verifyChange(reference,variation,profile=defaultProfile(),epsilon=.01){
 if(!Number.isFinite(epsilon)||epsilon<0)throw new RangeError('Invalid comparison tolerance');
 const a=scoreProfile(reference.metrics,reference.spatial,profile),b=scoreProfile(variation.metrics,variation.spatial,profile);
 const sameCoverage=a.components.every((c,i)=>(c.value===null)===(b.components[i].value===null)||c.configuredWeight===0);
 const comparable=sameCoverage&&a.score!==null&&b.score!==null;
 const delta=comparable?b.score-a.score:null;
 const components=a.components.map((c,i)=>({key:c.key,reference:c.value,variation:b.components[i].value,delta:c.value===null||b.components[i].value===null?null:b.components[i].value-c.value,pointDelta:comparable?b.components[i].points-c.points:null}));
 return {reference:a,variation:b,comparable,delta,epsilon,status:delta===null?'not-comparable':delta>epsilon?'improved':delta< -epsilon?'regressed':'unchanged',components};
}

export function appendHistory(entries,entry,limit=20){if(!Array.isArray(entries)||!entry||typeof entry.id!=='string'||!entry.id||!Number.isInteger(limit)||limit<1||limit>100)throw new RangeError('Invalid history entry');return [entry,...entries.filter(e=>e&&e.id!==entry.id)].slice(0,limit);}
