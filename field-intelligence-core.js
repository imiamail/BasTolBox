/* MyBAS Field Intelligence: offline-first, provider-independent domain core.
 * No network, device permissions, secrets, or implicit storage. */
(function(root){
  'use strict';
  const modules=Object.freeze([
    ['equipment-vision','Equipment Vision','planned'],
    ['spatial-scan','Spatial / LiDAR Scan','planned'],
    ['smart-routing','Smart Routing','planned'],
    ['digital-xray','Digital X-Ray / Installation History','planned'],
    ['blueprint-reading','Blueprint Reading','planned'],
    ['ar-installation','AR Installation','planned'],
    ['quality-inspection','Quality Inspection','planned'],
    ['material-estimate','Material Estimation','planned'],
    ['digital-twin','Digital Twin','planned'],
    ['ai-foreman','AI Foreman','planned'],
    ['commissioning','Commissioning','planned']
  ].map(([id,label,status])=>Object.freeze({id,label,status})));
  function string(v,max,required=false){
    if(typeof v!=='string'){if(!required&&(v==null))return '';throw new TypeError('Expected text');}
    const s=v.trim();
    if(s.length>max||(/[\x00-\x1f\x7f]/).test(s)||required&&!s)throw new RangeError('Invalid text');
    return s;
  }
  function id(v){const s=string(v,80,true);if(!/^[A-Za-z0-9_-]+$/.test(s))throw new RangeError('Invalid ID');return s;}
  function object(v){if(!v||typeof v!=='object'||Array.isArray(v))throw new TypeError('Expected record');return v;}
  function source(v){
    object(v); const url=new URL(string(v.url,2048,true));
    if(url.protocol!=='https:'||url.username||url.password||url.port)throw new RangeError('Use a public HTTPS source without credentials');
    if(!['manufacturer','distributor','user','other'].includes(v.kind))throw new RangeError('Unknown source type');
    return Object.freeze({url:url.href,kind:v.kind,title:string(v.title,200,true),model:string(v.model,120)});
  }
  function equipment(v){
    object(v);
    const manufacturer=string(v.manufacturer,120),model=string(v.model,120);
    const evidence=string(v.evidence,1000);
    const method=v.method||'manual';
    if(!['manual','ocr','vision'].includes(method))throw new RangeError('Unknown identification method');
    const sources=v.sources===undefined?[]:v.sources;
    if(!Array.isArray(sources)||sources.length>20)throw new RangeError('Invalid sources');
    const refs=Object.freeze(sources.map(source));
    const reviewed=v.reviewed===true;
    // Review is an explicit technician assertion, not proof of a match by this library.
    const matched=!!(manufacturer&&model&&refs.some(s=>s.kind==='manufacturer'&&s.model.toLowerCase()===model.toLowerCase()));
    const status=reviewed&&matched?'user-reviewed':manufacturer||model?'candidate':'unknown';
    return Object.freeze({schemaVersion:1,id:id(v.id),projectId:id(v.projectId),manufacturer,model,evidence,method,sources:refs,status});
  }
  function point(v){
    object(v);const p={};
    for(const axis of ['x','y','z']){
      if(typeof v[axis]!=='number'||!Number.isFinite(v[axis])||Math.abs(v[axis])>100000)throw new RangeError('Invalid coordinate in metres');
      p[axis]=v[axis];
    }
    return Object.freeze(p);
  }
  function spatialAnchor(v){
    object(v);
    if(!['manual','lidar','blueprint','ar'].includes(v.method))throw new RangeError('Unknown coordinate source');
    return Object.freeze({schemaVersion:1,id:id(v.id),projectId:id(v.projectId),frameId:id(v.frameId),floorId:id(v.floorId),units:'m',method:v.method,position:point(v.position)});
  }
  function distance(a,b){
    a=spatialAnchor(a);b=spatialAnchor(b);
    if(a.projectId!==b.projectId||a.frameId!==b.frameId)throw new RangeError('Coordinate frames differ');
    return Math.hypot(a.position.x-b.position.x,a.position.y-b.position.y,a.position.z-b.position.z);
  }
  function capabilities(env){
    env=env||{};
    return Object.freeze({camera:!!(env.isSecureContext&&env.navigator&&env.navigator.mediaDevices&&typeof env.navigator.mediaDevices.getUserMedia==='function'),photoImport:typeof env.File==='function',webXR:!!(env.navigator&&env.navigator.xr),lidar:'not-determined'});
  }
  const api=Object.freeze({schemaVersion:1,modules,equipment,spatialAnchor,distance,capabilities});
  if(typeof module==='object'&&module.exports)module.exports=api;else root.MB_FIELD_INTELLIGENCE=api;
})(typeof globalThis==='object'?globalThis:this);
