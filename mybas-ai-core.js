/* Shared MyBAS AI request boundary. No model, network, storage or permissions. */
(function(root){
  'use strict';
  const langs=Object.freeze(['en','ru','uk','fr','es','ar','hi','pa','ur','tl','zh-CN','zh-TW']);
  const features=Object.freeze({
    copilot: ['general','knowledge'],
    vision: ['equipment','technical'],
    engineer: ['building','technical'],
    teacher: ['learning','knowledge'],
    troubleshooter: ['diagnostics','technical'],
    blueprint: ['drawings','technical'],
    calculator: ['calculations','deterministic'],
    foreman: ['field','technical'],
    translator: ['language','knowledge'],
    research: ['sources','technical']
  });
  Object.values(features).forEach(Object.freeze);
  const sections=Object.freeze(['home','automation','electrical','emt','data-fiber','calculators','interactive-lab','academy','technical-atlas','safety-security','field-mode','installation-studio','field-intelligence','about']);
  function str(v,max,optional=false){
    if(optional&&v===undefined)return '';
    if(typeof v!=='string'||v.length>max||(!optional&&!v.trim())||v.includes('\0'))throw new TypeError('Invalid text');
    return v.trim();
  }
  function buildRequest(input){
    if(!input||typeof input!=='object'||Array.isArray(input))throw new TypeError('Expected request object');
    const {feature,language,section}=input;
    if(!Object.hasOwn(features,feature)||!langs.includes(language)||!sections.includes(section))throw new RangeError('Unknown feature, section or language');
    const prompt=str(input.prompt,4000);
    // Never collect project history, location, account data or DOM contents automatically.
    // Context must be explicitly selected and approved for this request.
    const context=input.context===undefined?[]:input.context;
    if(!Array.isArray(context)||context.length>8)throw new RangeError('Invalid context');
    if(context.length&&input.shareContext!==true)throw new Error('Explicit context sharing required');
    let total=0;
    const selected=context.map(c=>{
      if(!c||typeof c!=='object'||!['user-note','equipment-label','lesson-excerpt','drawing-description','calculator-input','source-excerpt'].includes(c.kind))throw new RangeError('Invalid context kind');
      const text=str(c.text,8000);
      total+=text.length;
      if(total>16000)throw new RangeError('Context too large');
      return Object.freeze({kind:c.kind,text});
    });
    const mode=features[feature][1];
    return Object.freeze({schemaVersion:1,feature,language,section,prompt,context:Object.freeze(selected),mode,
      requirements:Object.freeze({readOnly:true,externalTools:false,sourceEvidence:mode==='technical',verifiedCalculator:mode==='deterministic',humanReview:mode==='technical'||mode==='deterministic'})});
  }
  const api=Object.freeze({schemaVersion:1,langs,features,sections,buildRequest});
  if(typeof module==='object'&&module.exports)module.exports=api;else root.MB_AI_CORE=api;
})(typeof globalThis==='object'?globalThis:this);
