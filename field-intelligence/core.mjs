/* MyBAS Tools — Field Intelligence foundation, v1. No network calls or credentials. */
export const VERSION = 1;
export const MODULES = Object.freeze([
  {id:"equipment-vision",priority:1},
  {id:"spatial-scan",priority:2},
  {id:"blueprint-reader",priority:3},
  {id:"smart-routing",priority:4},
  {id:"materials",priority:5},
  {id:"digital-xray",priority:6},
  {id:"ar-installation",priority:7},
  {id:"quality-inspection",priority:8},
  {id:"commissioning",priority:9},
  {id:"digital-twin",priority:10},
  {id:"foreman",priority:11}
].map(m=>Object.freeze({...m,status:"planned"})));
export const LOCALES=Object.freeze(["en","ru","uk","fr","es","ar","hi","pa","ur","tl","zh-CN","zh-TW"]);
const MAX_IMAGE=12*1024*1024;
const allowedTypes=new Set(["image/jpeg","image/png","image/webp"]);
const text=(value,max=200)=>{if(typeof value!=="string"||!value.trim()||value.length>max)throw new TypeError("Invalid text");return value.trim();};
const position=(p)=>{if(!Array.isArray(p)||p.length!==3||!p.every(n=>typeof n==="number"&&Number.isFinite(n)))throw new TypeError("Expected finite XYZ coordinates in metres");return [...p];};
const safeId=(s)=>{s=text(s,100);if(!/^[a-zA-Z0-9_-]+$/.test(s))throw new TypeError("Invalid identifier");return s;};
const confidence=(n)=>{if(typeof n!=="number"||!Number.isFinite(n)||n<0||n>1)throw new TypeError("Invalid confidence");return n;};
export function newProject({id,name}){
  return {schemaVersion:VERSION,id:safeId(id),name:text(name),units:"m",coordinateSystem:"right-handed-y-up",origin:[0,0,0],revision:0,rooms:[],assets:[],routes:[],observations:[],attachments:[]};
}
export function newAsset({id,roomId,kind,location,manufacturer,model}){
  return {id:safeId(id),roomId:safeId(roomId),kind:text(kind,80),location:position(location),manufacturer:manufacturer?text(manufacturer):null,model:model?text(model):null,verification:"unverified"};
}
export function newObservation({id,assetId,source,modelCandidates=[]}){
  if(!["manual","camera","scan","blueprint"].includes(source))throw new TypeError("Invalid source");
  if(!Array.isArray(modelCandidates)||modelCandidates.length>10)throw new TypeError("Invalid candidates");
  return {id:safeId(id),assetId:assetId==null?null:safeId(assetId),source,verification:"unverified",candidates:modelCandidates.map(c=>({manufacturer:text(c.manufacturer),model:text(c.model),confidence:confidence(c.confidence),evidence:text(c.evidence,1000)}))};
}
export function validateImage(file){
  if(!file||!allowedTypes.has(file.type)||!Number.isFinite(file.size)||file.size<=0||file.size>MAX_IMAGE)throw new TypeError("Use JPEG, PNG or WebP up to 12 MiB");
  return file;
}
// Start only after explicit user gesture; caller owns lifecycle and must stop on exit.
export async function startCamera(mediaDevices=globalThis.navigator?.mediaDevices){
  if(!mediaDevices?.getUserMedia)throw new Error("Camera unavailable; use local file picker");
  return mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:"environment"}}});
}
export function stopCamera(stream){for(const t of stream?.getTracks?.()??[])t.stop();}
// Re-encode a local image/frame; do not attach original metadata or upload.
// Caller must obtain explicit consent separately before any external processing.
export async function captureFrame(video,{maxSide=1600,documentRef=globalThis.document}={}){
  if(!Number.isInteger(maxSide)||maxSide<256||maxSide>2400)throw new TypeError("Invalid image size");
  const w=video?.videoWidth,h=video?.videoHeight;
  if(!Number.isFinite(w)||!Number.isFinite(h)||w<=0||h<=0||!documentRef)throw new Error("No camera frame ready");
  const scale=Math.min(1,maxSide/Math.max(w,h)),canvas=documentRef.createElement("canvas");
  canvas.width=Math.max(1,Math.round(w*scale));canvas.height=Math.max(1,Math.round(h*scale));
  const ctx=canvas.getContext("2d");if(!ctx)throw new Error("Canvas unavailable");
  ctx.drawImage(video,0,0,canvas.width,canvas.height);
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>{try{resolve(validateImage(blob));}catch(e){reject(e);}},"image/jpeg",0.85));
}
// Adapter boundary: deliberately no default AI service, no automatic uploads.
export async function identifyEquipment({image,consent,provider,signal}){
  validateImage(image);
  if(consent!==true)throw new Error("Explicit image processing consent required");
  if(typeof provider?.identify!=="function")throw new Error("Recognition provider not configured");
  if(signal?.aborted)throw new Error("Recognition cancelled");
  const result=await provider.identify({image,signal});
  if(signal?.aborted)throw new Error("Recognition cancelled");
  return newObservation({id:result.id,assetId:null,source:"camera",modelCandidates:result.candidates});
}
