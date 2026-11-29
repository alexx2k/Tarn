import {PNG} from 'pngjs';
// Recreate the approved Tarn mark from design/tarn/symbol.svg at Windows icon scale.
// A rounded dark tile and a larger mark replace the padded Android adaptive icon.
const shapes=[
 ['#E6F1F6',[53,103],[[75,49,113,22,160,22],[207,22,245,49,267,103],[237,62,202,39,160,39],[118,39,83,62,53,103]]],
 ['#8CB9CF',[25,120],[[80,84,122,91,168,111],[214,131,252,134,295,103],[263,152,215,155,163,132],[113,110,75,106,25,120]]],
 ['#3F6D89',[40,151],[[87,128,125,135,166,151],[208,168,245,169,279,144],[251,185,206,189,164,171],[119,152,84,148,40,151]]]
];
const polygons=shapes.map(([color,start,curves])=>{let [x,y]=start;const points=[[x,y]];for(const [a,b,c,d,e,f] of curves){for(let i=1;i<=18;i++){const t=i/18,u=1-t;points.push([u*u*u*x+3*u*u*t*a+3*u*t*t*c+t*t*t*e,u*u*u*y+3*u*u*t*b+3*u*t*t*d+t*t*t*f]);}x=e;y=f;}return {color:[1,3,5].map(i=>parseInt(color.slice(i,i+2),16)),points};});
function inside(points,x,y){let hit=false;for(let i=0,j=points.length-1;i<points.length;j=i++){const a=points[i],b=points[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])hit=!hit;}return hit;}
export function windowsIcon(size){
 const out=new PNG({width:size,height:size}),samples=size>=128?2:4;
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  let rgb=[0,0,0],alpha=0;
  for(let j=0;j<samples;j++)for(let i=0;i<samples;i++){
   const px=(x+(i+.5)/samples)/size,py=(y+(j+.5)/samples)/size,dx=Math.max(0,Math.abs(px-.5)-.34),dy=Math.max(0,Math.abs(py-.5)-.34);
   if(dx*dx+dy*dy>.145*.145)continue;
   let color=[11,22,36];
   // 86% canvas width; actual artwork centred vertically.
   const sx=(px-.5)*270/.86+160,sy=(py-.5)*270/.86+103;
   for(const shape of polygons)if(inside(shape.points,sx,sy))color=shape.color;
   rgb=rgb.map((v,k)=>v+color[k]);alpha++;
  }
  const o=(y*size+x)*4;for(let k=0;k<3;k++)out.data[o+k]=alpha?Math.round(rgb[k]/alpha):0;out.data[o+3]=Math.round(255*alpha/(samples*samples));
 }
 return PNG.sync.write(out);
}
export function windowsIco(){const sizes=[16,24,32,48,64,128,256],images=sizes.map(windowsIcon),header=Buffer.alloc(6+16*sizes.length);header.writeUInt16LE(1,2);header.writeUInt16LE(sizes.length,4);let offset=header.length;for(let i=0;i<sizes.length;i++){const at=6+i*16;header[at]=header[at+1]=sizes[i]===256?0:sizes[i];header.writeUInt16LE(1,at+4);header.writeUInt16LE(32,at+6);header.writeUInt32LE(images[i].length,at+8);header.writeUInt32LE(offset,at+12);offset+=images[i].length;}return Buffer.concat([header,...images]);}
