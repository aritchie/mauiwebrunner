//! Licensed to the .NET Foundation under one or more agreements.
//! The .NET Foundation licenses this file to you under the MIT license.

const e=()=>(async()=>{try{return new WebAssembly.Module(Uint8Array.from(atob("AGFzbQEAAAABBAFgAAADAgEAChABDgACaR9AAQMAAAsACxoL"),e=>e.codePointAt(0))),!0}catch(e){return!1}})(),o=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,15,1,13,0,65,1,253,15,65,2,253,15,253,128,2,11])),t=async()=>WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11])),n=Symbol.for("wasm promise_control");function r(e,o){let t=null;const r=new Promise(function(n,r){t={isDone:!1,promise:null,resolve:o=>{t.isDone||(t.isDone=!0,n(o),e&&e())},reject:e=>{t.isDone||(t.isDone=!0,r(e),o&&o())}}});t.promise=r;const s=r;return s[n]=t,{promise:s,promise_control:t}}function s(e){return e[n]}function i(e){e&&function(e){return void 0!==e[n]}(e)||We(!1,"Promise is not controllable")}const a="__mono_message__",l=["debug","log","trace","warn","info","error"],c="MONO_WASM: ";let d,u,f,m,g,p;function h(e){m=e}function b(e){if(ke.diagnosticTracing){const o="function"==typeof e?e():e;console.debug(c+o)}}function w(e,...o){console.info(c+e,...o)}function y(e,...o){console.info(e,...o)}function v(e,...o){console.warn(c+e,...o)}function _(e,...o){if(o&&o.length>0&&o[0]&&"object"==typeof o[0]){if(o[0].silent)return;if(o[0].toString)return void console.error(c+e,o[0].toString())}console.error(c+e,...o)}function A(e,o,t){return function(...n){try{let r=n[0];if(void 0===r)r="undefined";else if(null===r)r="null";else if("function"==typeof r)r=r.toString();else if("string"!=typeof r)try{r=JSON.stringify(r)}catch(e){r=r.toString()}o(t?JSON.stringify({method:e,payload:r,arguments:n.slice(1)}):[e+r,...n.slice(1)])}catch(e){f.error(`proxyConsole failed: ${e}`)}}}function x(e,o,t){u=o,m=e,f={...o};const n=`${t}/console`.replace("https://","wss://").replace("http://","ws://");d=new WebSocket(n),d.addEventListener("error",E),d.addEventListener("close",j),function(){for(const e of l)u[e]=A(`console.${e}`,R,!0)}()}function T(e){let o=30;const t=()=>{d?0==d.bufferedAmount||0==o?(e&&y(e),function(){for(const e of l)u[e]=A(`console.${e}`,f.log,!1)}(),d.removeEventListener("error",E),d.removeEventListener("close",j),d.close(1e3,e),d=void 0):(o--,globalThis.setTimeout(t,100)):e&&f&&f.log(e)};t()}function R(e){d&&d.readyState===WebSocket.OPEN?d.send(e):f.log(e)}function E(e){f.error(`[${m}] proxy console websocket error: ${e}`,e)}function j(e){f.debug(`[${m}] proxy console websocket closed: ${e}`,e)}function D(){ke.preferredIcuAsset=C(ke.config);let e="invariant"==ke.config.globalizationMode;if(!e)if(ke.preferredIcuAsset)ke.diagnosticTracing&&b("ICU data archive(s) available, disabling invariant mode");else{if("custom"===ke.config.globalizationMode||"all"===ke.config.globalizationMode||"sharded"===ke.config.globalizationMode){const e="invariant globalization mode is inactive and no ICU data archives are available";throw _(`ERROR: ${e}`),new Error(e)}ke.diagnosticTracing&&b("ICU data archive(s) not available, using invariant globalization mode"),e=!0,ke.preferredIcuAsset=null}const o="DOTNET_SYSTEM_GLOBALIZATION_INVARIANT",t=ke.config.environmentVariables;if(void 0===t[o]&&e&&(t[o]="1"),void 0===t.TZ)try{const e=Intl.DateTimeFormat().resolvedOptions().timeZone||null;e&&(t.TZ=e)}catch(e){w("failed to detect timezone, will fallback to UTC")}}function C(e){var o;if((null===(o=e.resources)||void 0===o?void 0:o.icu)&&"invariant"!=e.globalizationMode){const o=e.applicationCulture||(Me?globalThis.navigator&&globalThis.navigator.languages&&globalThis.navigator.languages[0]:Intl.DateTimeFormat().resolvedOptions().locale);e.applicationCulture||(e.applicationCulture=o);const t=e.resources.icu;let n=null;if("custom"===e.globalizationMode){if(t.length>=1)return t[0].name}else o&&"all"!==e.globalizationMode?"sharded"===e.globalizationMode&&(n=function(e){const o=e.split("-")[0];return"en"===o||["fr","fr-FR","it","it-IT","de","de-DE","es","es-ES"].includes(e)?"icudt_EFIGS.dat":["zh","ko","ja"].includes(o)?"icudt_CJK.dat":"icudt_no_CJK.dat"}(o)):n="icudt.dat";if(n)for(let e=0;e<t.length;e++){const o=t[e];if(o.virtualPath===n)return o.name}}return e.globalizationMode="invariant",null}(new Date).valueOf();const M=class{constructor(e){this.url=e}toString(){return this.url}};async function S(e){if(Se&&"function"!=typeof globalThis.atob){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";globalThis.atob=o=>{const t=String(o).replace(/=+$/,"");let n="";for(let o=0,r=0,s=0;s<t.length;s++){const i=e.indexOf(t.charAt(s));-1!==i&&(r=o%4?64*r+i:i,o++%4&&(n+=String.fromCharCode(255&r>>(-2*o&6))))}return n}}if(Ee){const e=await import(/*! webpackIgnore: true */"process"),o=14;if(e.versions.node.split(".")[0]<o)throw new Error(`NodeJS at '${e.execPath}' has too low version '${e.versions.node}', please use at least ${o}.`)}const o=/*! webpackIgnore: true */import.meta.url,t=o.indexOf("?");var n;if(t>0&&(ke.modulesUniqueQuery=o.substring(t)),ke.scriptUrl=o.replace(/\\/g,"/").replace(/[?#].*/,""),ke.scriptDirectory=(n=ke.scriptUrl).slice(0,n.lastIndexOf("/"))+"/",ke.locateFile=e=>"URL"in globalThis&&globalThis.URL!==M?new URL(e,ke.scriptDirectory).toString():I(e)?e:ke.scriptDirectory+e,ke.fetch_like=U,ke.out=console.log,ke.err=console.error,ke.onDownloadResourceProgress=e.onDownloadResourceProgress,Me&&globalThis.navigator){const e=globalThis.navigator,o=e.userAgentData&&e.userAgentData.brands;o&&o.length>0?ke.isChromium=o.some(e=>"Google Chrome"===e.brand||"Microsoft Edge"===e.brand||"Chromium"===e.brand):e.userAgent&&(ke.isChromium=e.userAgent.includes("Chrome"),ke.isFirefox=e.userAgent.includes("Firefox"))}void 0===globalThis.URL&&(globalThis.URL=M)}async function U(e,o){try{const t="function"==typeof globalThis.fetch;if(Ee){const n=e.startsWith("file://");if(!n&&t)return globalThis.fetch(e,o||{credentials:"same-origin"});g||(p=await import(/*! webpackIgnore: true */"url"),g=await import(/*! webpackIgnore: true */"fs")),n&&(e=p.fileURLToPath(e));const r=await g.promises.readFile(e);return{ok:!0,headers:{length:0,get:()=>null},url:e,arrayBuffer:()=>r,json:()=>JSON.parse(r),text:()=>{throw new Error("NotImplementedException")}}}if(t)return globalThis.fetch(e,o||{credentials:"same-origin"});if("function"==typeof read)return{ok:!0,url:e,headers:{length:0,get:()=>null},arrayBuffer:()=>new Uint8Array(read(e,"binary")),json:()=>JSON.parse(read(e,"utf8")),text:()=>read(e,"utf8")}}catch(o){return{ok:!1,url:e,status:500,headers:{length:0,get:()=>null},statusText:"ERR28: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o},text:()=>{throw o}}}throw new Error("No fetch implementation available")}const P=/^[a-zA-Z][a-zA-Z\d+\-.]*?:\/\//,k=/[a-zA-Z]:[\\/]/;function I(e){return Ee||Se?e.startsWith("/")||e.startsWith("\\")||-1!==e.indexOf("///")||k.test(e):P.test(e)}let O,$=0;const L=[],N=[],z=new Map,F={"js-module-runtime":!0,"js-module-dotnet":!0,"js-module-native":!0,"js-module-diagnostics":!0},W={...F,"js-module-library-initializer":!0},V={...F,dotnetwasm:!0,heap:!0,manifest:!0},B={...W,manifest:!0},J={...W,dotnetwasm:!0},H={dotnetwasm:!0,symbols:!0},Q={...W,dotnetwasm:!0,symbols:!0},q={symbols:!0};function G(e){return!("icu"==e.behavior&&e.name!=ke.preferredIcuAsset)}function Z(e,o,t){null!=o||(o=[]),We(1==o.length,`Expect to have one ${t} asset in resources`);const n=o[0];return n.behavior=t,K(n),e.push(n),n}function K(e){V[e.behavior]&&z.set(e.behavior,e)}function X(e){We(V[e],`Unknown single asset behavior ${e}`);const o=z.get(e);if(o&&!o.resolvedUrl)if(o.resolvedUrl=ke.locateFile(o.name),F[o.behavior]){const e=me(o);e?("string"!=typeof e&&We(!1,"loadBootResource response for 'dotnetjs' type should be a URL string"),o.resolvedUrl=e):o.resolvedUrl=le(o.resolvedUrl,o.behavior)}else if("dotnetwasm"!==o.behavior)throw new Error(`Unknown single asset behavior ${e}`);return o}function Y(e){const o=X(e);return We(o,`Single asset for ${e} not found`),o}let ee=!1;async function oe(){if(!ee){ee=!0,ke.diagnosticTracing&&b("mono_download_assets");try{const e=[],o=[],t=(e,o)=>{!Q[e.behavior]&&G(e)&&ke.expected_instantiated_assets_count++,!J[e.behavior]&&G(e)&&(ke.expected_downloaded_assets_count++,o.push(se(e)))};for(const o of L)t(o,e);for(const e of N)t(e,o);ke.allDownloadsQueued.promise_control.resolve(),Promise.all([...e,...o]).then(()=>{ke.allDownloadsFinished.promise_control.resolve()}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e}),await ke.runtimeModuleLoaded.promise;const n=async e=>{const o=await e;if(H[o.behavior])return"symbols"===o.behavior&&(await Pe.instantiate_symbols_asset(o),ge(o)),void++ke.actual_downloaded_assets_count;if(o.buffer){if(!Q[o.behavior]){o.buffer&&"object"==typeof o.buffer||We(!1,"asset buffer must be array-like or buffer-like or promise of these"),"string"!=typeof o.resolvedUrl&&We(!1,"resolvedUrl must be string");const e=o.resolvedUrl,t=await o.buffer,n=new Uint8Array(t);ge(o),await Pe.beforeOnRuntimeInitialized.promise,await Pe.afterInstantiateWasm.promise,Pe.instantiate_asset(o,e,n)}}else o.isOptional||We(!1,"Expected asset to have the downloaded buffer"),!J[o.behavior]&&G(o)&&ke.expected_downloaded_assets_count--,!Q[o.behavior]&&G(o)&&ke.expected_instantiated_assets_count--},r=[],s=[];for(const o of e)r.push(n(o));for(const e of o)s.push(n(e));Promise.all(r).then(()=>{Ce||Pe.coreAssetsInMemory.promise_control.resolve()}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e}),Promise.all(s).then(async()=>{Ce||(await Pe.coreAssetsInMemory.promise,Pe.allAssetsInMemory.promise_control.resolve())}).catch(e=>{throw ke.err("Error in mono_download_assets: "+e),Xe(1,e),e})}catch(e){throw ke.err("Error in mono_download_assets: "+e),e}}}let te=!1;function ne(){if(te)return;te=!0;const e=ke.config,o=[];if(e.assets)for(const o of e.assets)"object"!=typeof o&&We(!1,`asset must be object, it was ${typeof o} : ${o}`),"string"!=typeof o.behavior&&We(!1,"asset behavior must be known string"),"string"!=typeof o.name&&We(!1,"asset name must be string"),o.resolvedUrl&&"string"!=typeof o.resolvedUrl&&We(!1,"asset resolvedUrl could be string"),o.hash&&"string"!=typeof o.hash&&We(!1,"asset resolvedUrl could be string"),o.pendingDownload&&"object"!=typeof o.pendingDownload&&We(!1,"asset pendingDownload could be object"),o.isCore?L.push(o):N.push(o),K(o);else if(e.resources){const t=e.resources;t.wasmNative||We(!1,"resources.wasmNative must be defined"),t.jsModuleNative||We(!1,"resources.jsModuleNative must be defined"),t.jsModuleRuntime||We(!1,"resources.jsModuleRuntime must be defined"),Z(N,t.wasmNative,"dotnetwasm"),Z(o,t.jsModuleNative,"js-module-native"),Z(o,t.jsModuleRuntime,"js-module-runtime"),t.jsModuleDiagnostics&&Z(o,t.jsModuleDiagnostics,"js-module-diagnostics");const n=(e,o,t)=>{const n=e;n.behavior=o,t?(n.isCore=!0,L.push(n)):N.push(n)};if(t.coreAssembly)for(let e=0;e<t.coreAssembly.length;e++)n(t.coreAssembly[e],"assembly",!0);if(t.assembly)for(let e=0;e<t.assembly.length;e++)n(t.assembly[e],"assembly",!t.coreAssembly);if(0!=e.debugLevel&&ke.isDebuggingSupported()){if(t.corePdb)for(let e=0;e<t.corePdb.length;e++)n(t.corePdb[e],"pdb",!0);if(t.pdb)for(let e=0;e<t.pdb.length;e++)n(t.pdb[e],"pdb",!t.corePdb)}if(e.loadAllSatelliteResources&&t.satelliteResources)for(const e in t.satelliteResources)for(let o=0;o<t.satelliteResources[e].length;o++){const r=t.satelliteResources[e][o];r.culture=e,n(r,"resource",!t.coreAssembly)}if(t.coreVfs)for(let e=0;e<t.coreVfs.length;e++)n(t.coreVfs[e],"vfs",!0);if(t.vfs)for(let e=0;e<t.vfs.length;e++)n(t.vfs[e],"vfs",!t.coreVfs);const r=C(e);if(r&&t.icu)for(let e=0;e<t.icu.length;e++){const o=t.icu[e];o.name===r&&n(o,"icu",!1)}if(t.wasmSymbols)for(let e=0;e<t.wasmSymbols.length;e++)n(t.wasmSymbols[e],"symbols",!1)}if(e.appsettings)for(let o=0;o<e.appsettings.length;o++){const t=e.appsettings[o],n=pe(t);"appsettings.json"!==n&&n!==`appsettings.${e.applicationEnvironment}.json`||N.push({name:t,behavior:"vfs",cache:"no-cache",useCredentials:!0})}e.assets=[...L,...N,...o]}async function re(e){const o=await se(e);return await o.pendingDownloadInternal.response,o.buffer}async function se(e){try{return await ie(e)}catch(o){if(!ke.enableDownloadRetry)throw o;if(Se||Ee)throw o;if(e.pendingDownload&&e.pendingDownloadInternal==e.pendingDownload)throw o;if(e.resolvedUrl&&-1!=e.resolvedUrl.indexOf("file://"))throw o;if(o&&404==o.status)throw o;e.pendingDownloadInternal=void 0,await ke.allDownloadsQueued.promise;try{return ke.diagnosticTracing&&b(`Retrying download '${e.name}'`),await ie(e)}catch(o){return e.pendingDownloadInternal=void 0,await new Promise(e=>globalThis.setTimeout(e,100)),ke.diagnosticTracing&&b(`Retrying download (2) '${e.name}' after delay`),await ie(e)}}}async function ie(e){for(;O;)await O.promise;try{++$,$==ke.maxParallelDownloads&&(ke.diagnosticTracing&&b("Throttling further parallel downloads"),O=r());const o=await async function(e){if(e.pendingDownload&&(e.pendingDownloadInternal=e.pendingDownload),e.pendingDownloadInternal&&e.pendingDownloadInternal.response)return e.pendingDownloadInternal.response;if(e.buffer){const o=await e.buffer;return e.resolvedUrl||(e.resolvedUrl="undefined://"+e.name),e.pendingDownloadInternal={url:e.resolvedUrl,name:e.name,response:Promise.resolve({ok:!0,arrayBuffer:()=>o,json:()=>JSON.parse(new TextDecoder("utf-8").decode(o)),text:()=>new TextDecoder("utf-8").decode(o),headers:{get:()=>{}}})},e.pendingDownloadInternal.response}const o=e.loadRemote&&ke.config.remoteSources?ke.config.remoteSources:[""];let t;for(let n of o){n=n.trim(),"./"===n&&(n="");const o=ae(e,n);e.name===o?ke.diagnosticTracing&&b(`Attempting to download '${o}'`):ke.diagnosticTracing&&b(`Attempting to download '${o}' for ${e.name}`);try{e.resolvedUrl=o;const n=ue(e);if(e.pendingDownloadInternal=n,t=await n.response,!t||!t.ok)continue;return t}catch(e){t||(t={ok:!1,url:o,status:0,statusText:""+e});continue}}const n=e.isOptional||e.name.match(/\.pdb$/)&&ke.config.ignorePdbLoadErrors;if(t||We(!1,`Response undefined ${e.name}`),!n){const o=new Error(`download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`);throw o.status=t.status,o}w(`optional download '${t.url}' for ${e.name} failed ${t.status} ${t.statusText}`)}(e);return o?(H[e.behavior]||(e.buffer=await o.arrayBuffer(),++ke.actual_downloaded_assets_count),e):e}finally{if(--$,O&&$==ke.maxParallelDownloads-1){ke.diagnosticTracing&&b("Resuming more parallel downloads");const e=O;O=void 0,e.promise_control.resolve()}}}function ae(e,o){let t;return null==o&&We(!1,`sourcePrefix must be provided for ${e.name}`),e.resolvedUrl?t=e.resolvedUrl:(t=""===o?"assembly"===e.behavior||"pdb"===e.behavior?e.name:"resource"===e.behavior&&e.culture&&""!==e.culture?`${e.culture}/${e.name}`:e.name:o+e.name,t=le(ke.locateFile(t),e.behavior)),t&&"string"==typeof t||We(!1,"attemptUrl need to be path or url string"),t}function le(e,o){return ke.modulesUniqueQuery&&B[o]&&(e+=ke.modulesUniqueQuery),e}let ce=0;const de=new Set;function ue(e){try{e.resolvedUrl||We(!1,"Request's resolvedUrl must be set");const o=function(e){let o=e.resolvedUrl;if(ke.loadBootResource){const t=me(e);if(t instanceof Promise)return t;"string"==typeof t&&(o=t)}const t={};return e.cache?t.cache=e.cache:ke.config.disableNoCacheFetch||(t.cache="no-cache"),e.useCredentials?t.credentials="include":!ke.config.disableIntegrityCheck&&e.hash&&(t.integrity=e.hash),ke.fetch_like(o,t)}(e),t={name:e.name,url:e.resolvedUrl,response:o};return de.add(e.name),t.response.then(()=>{"assembly"==e.behavior&&ke.loadedAssemblies.push(e.name),ce++,ke.onDownloadResourceProgress&&ke.onDownloadResourceProgress(ce,de.size)}),t}catch(o){const t={ok:!1,url:e.resolvedUrl,status:500,statusText:"ERR29: "+o,arrayBuffer:()=>{throw o},json:()=>{throw o}};return{name:e.name,url:e.resolvedUrl,response:Promise.resolve(t)}}}const fe={resource:"assembly",assembly:"assembly",pdb:"pdb",icu:"globalization",vfs:"configuration",manifest:"manifest",dotnetwasm:"dotnetwasm","js-module-dotnet":"dotnetjs","js-module-native":"dotnetjs","js-module-runtime":"dotnetjs"};function me(e){var o;if(ke.loadBootResource){const t=null!==(o=e.hash)&&void 0!==o?o:"",n=e.resolvedUrl,r=fe[e.behavior];if(r){const o=ke.loadBootResource(r,e.name,n,t,e.behavior);return"string"==typeof o?function(e){return"string"!=typeof e&&We(!1,"url must be a string"),!I(e)&&0!==e.indexOf("./")&&0!==e.indexOf("../")&&globalThis.URL&&globalThis.document&&globalThis.document.baseURI&&(e=new URL(e,globalThis.document.baseURI).toString()),e}(o):o}}}function ge(e){e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null}function pe(e){let o=e.lastIndexOf("/");return o>=0&&o++,e.substring(o)}async function he(e){e&&await Promise.all((null!=e?e:[]).map(e=>async function(e){try{const o=e.name;if(!e.moduleExports){const t=le(ke.locateFile(o),"js-module-library-initializer");ke.diagnosticTracing&&b(`Attempting to import '${t}' for ${e}`),e.moduleExports=await import(/*! webpackIgnore: true */t)}ke.libraryInitializers.push({scriptName:o,exports:e.moduleExports})}catch(o){v(`Failed to import library initializer '${e}': ${o}`)}}(e)))}async function be(e,o){if(!ke.libraryInitializers)return;const t=[];for(let n=0;n<ke.libraryInitializers.length;n++){const r=ke.libraryInitializers[n];r.exports[e]&&t.push(we(r.scriptName,e,()=>r.exports[e](...o)))}await Promise.all(t)}async function we(e,o,t){try{await t()}catch(t){throw v(`Failed to invoke '${o}' on library initializer '${e}': ${t}`),Xe(1,t),t}}function ye(e,o){if(e===o)return e;const t={...o};return void 0!==t.assets&&t.assets!==e.assets&&(t.assets=[...e.assets||[],...t.assets||[]]),void 0!==t.resources&&(t.resources=_e(e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[]},t.resources)),void 0!==t.environmentVariables&&(t.environmentVariables={...e.environmentVariables||{},...t.environmentVariables||{}}),void 0!==t.runtimeOptions&&t.runtimeOptions!==e.runtimeOptions&&(t.runtimeOptions=[...e.runtimeOptions||[],...t.runtimeOptions||[]]),Object.assign(e,t)}function ve(e,o){if(e===o)return e;const t={...o};return t.config&&(e.config||(e.config={}),t.config=ye(e.config,t.config)),Object.assign(e,t)}function _e(e,o){if(e===o)return e;const t={...o};return void 0!==t.coreAssembly&&(t.coreAssembly=[...e.coreAssembly||[],...t.coreAssembly||[]]),void 0!==t.assembly&&(t.assembly=[...e.assembly||[],...t.assembly||[]]),void 0!==t.lazyAssembly&&(t.lazyAssembly=[...e.lazyAssembly||[],...t.lazyAssembly||[]]),void 0!==t.corePdb&&(t.corePdb=[...e.corePdb||[],...t.corePdb||[]]),void 0!==t.pdb&&(t.pdb=[...e.pdb||[],...t.pdb||[]]),void 0!==t.jsModuleNative&&(t.jsModuleNative=[...e.jsModuleNative||[],...t.jsModuleNative||[]]),void 0!==t.jsModuleDiagnostics&&(t.jsModuleDiagnostics=[...e.jsModuleDiagnostics||[],...t.jsModuleDiagnostics||[]]),void 0!==t.jsModuleRuntime&&(t.jsModuleRuntime=[...e.jsModuleRuntime||[],...t.jsModuleRuntime||[]]),void 0!==t.wasmSymbols&&(t.wasmSymbols=[...e.wasmSymbols||[],...t.wasmSymbols||[]]),void 0!==t.wasmNative&&(t.wasmNative=[...e.wasmNative||[],...t.wasmNative||[]]),void 0!==t.icu&&(t.icu=[...e.icu||[],...t.icu||[]]),void 0!==t.satelliteResources&&(t.satelliteResources=function(e,o){if(e===o)return e;for(const t in o)e[t]=[...e[t]||[],...o[t]||[]];return e}(e.satelliteResources||{},t.satelliteResources||{})),void 0!==t.modulesAfterConfigLoaded&&(t.modulesAfterConfigLoaded=[...e.modulesAfterConfigLoaded||[],...t.modulesAfterConfigLoaded||[]]),void 0!==t.modulesAfterRuntimeReady&&(t.modulesAfterRuntimeReady=[...e.modulesAfterRuntimeReady||[],...t.modulesAfterRuntimeReady||[]]),void 0!==t.extensions&&(t.extensions={...e.extensions||{},...t.extensions||{}}),void 0!==t.vfs&&(t.vfs=[...e.vfs||[],...t.vfs||[]]),Object.assign(e,t)}function Ae(){const e=ke.config;if(e.environmentVariables=e.environmentVariables||{},e.runtimeOptions=e.runtimeOptions||[],e.resources=e.resources||{assembly:[],jsModuleNative:[],jsModuleRuntime:[],wasmNative:[],vfs:[],satelliteResources:{}},e.assets){ke.diagnosticTracing&&b("config.assets is deprecated, use config.resources instead");for(const o of e.assets){const t={};switch(o.behavior){case"assembly":t.assembly=[o];break;case"pdb":t.pdb=[o];break;case"resource":t.satelliteResources={},t.satelliteResources[o.culture]=[o];break;case"icu":t.icu=[o];break;case"symbols":t.wasmSymbols=[o];break;case"vfs":t.vfs=[o];break;case"dotnetwasm":t.wasmNative=[o];break;case"js-module-runtime":t.jsModuleRuntime=[o];break;case"js-module-native":t.jsModuleNative=[o];break;case"js-module-diagnostics":t.jsModuleDiagnostics=[o];break;case"js-module-dotnet":break;default:throw new Error(`Unexpected behavior ${o.behavior} of asset ${o.name}`)}_e(e.resources,t)}}e.debugLevel,void 0===e.virtualWorkingDirectory&&(e.virtualWorkingDirectory=Ue),e.applicationEnvironment||(e.applicationEnvironment="Production"),e.applicationCulture&&(e.environmentVariables.LANG=`${e.applicationCulture}.UTF-8`),Pe.diagnosticTracing=ke.diagnosticTracing=!!e.diagnosticTracing,Pe.waitForDebugger=e.waitForDebugger,ke.maxParallelDownloads=e.maxParallelDownloads||ke.maxParallelDownloads,ke.enableDownloadRetry=void 0!==e.enableDownloadRetry?e.enableDownloadRetry:ke.enableDownloadRetry}let xe=!1;async function Te(e){var o;if(xe)await ke.afterConfigLoaded.promise;else try{if(xe=!0,Ae(),await he(null===(o=ke.config.resources)||void 0===o?void 0:o.modulesAfterConfigLoaded),await be("onRuntimeConfigLoaded",[ke.config]),e.onConfigLoaded)try{await e.onConfigLoaded(ke.config,Oe),Ae()}catch(e){throw _("onConfigLoaded() failed",e),e}Ae(),ke.afterConfigLoaded.promise_control.resolve(ke.config)}catch(o){const t=`Failed to initialize config ${o} ${null==o?void 0:o.stack}`;throw ke.config=e.config=Object.assign(ke.config,{message:t,error:o,isError:!0}),Xe(1,new Error(t)),o}}function Re(){return!!globalThis.navigator&&(ke.isChromium||ke.isFirefox)}"function"==typeof importScripts&&(globalThis.dotnetSidecar=!0);const Ee="object"==typeof process&&"object"==typeof process.versions&&"string"==typeof process.versions.node,je="function"==typeof importScripts,De=je&&"undefined"!=typeof dotnetSidecar,Ce=je&&!De,Me="object"==typeof window||je&&!Ee,Se=!Me&&!Ee,Ue="/";let Pe={},ke={},Ie={},Oe={},$e={},Le=!1;const Ne={},ze={config:Ne},Fe={mono:{},binding:{},internal:$e,module:ze,loaderHelpers:ke,runtimeHelpers:Pe,diagnosticHelpers:Ie,api:Oe};function We(e,o){if(e)return;const t="Assert failed: "+("function"==typeof o?o():o),n=new Error(t);_(t,n),Pe.nativeAbort(n)}function Ve(){return void 0!==ke.exitCode}function Be(){return Pe.runtimeReady&&!Ve()}function Je(){Ve()&&We(!1,`.NET runtime already exited with ${ke.exitCode} ${ke.exitReason}. You can use dotnet.runMain() which doesn't exit the runtime.`),Pe.runtimeReady||We(!1,".NET runtime didn't start yet. Please call dotnet.create() first.")}function He(){Me&&(globalThis.addEventListener("unhandledrejection",eo),globalThis.addEventListener("error",oo))}let Qe,qe;function Ge(){Qe=ze.onAbort,qe=ze.onExit,ze.onAbort=Ke,ze.onExit=Ze}function Ze(e){qe&&qe(e),Xe(e,ke.exitReason)}function Ke(e){Qe&&Qe(e||ke.exitReason),Xe(1,e||ke.exitReason)}function Xe(e,o){var t;const n=o&&"object"==typeof o;e=n&&"number"==typeof o.status?o.status:void 0===e?-1:e;const r=n&&"string"==typeof o.message?o.message:""+o;(o=n?o:Pe.ExitStatus?function(e,o){const t=new Pe.ExitStatus(e);return t.message=o,t.toString=()=>o,t}(e,r):new Error("Exit with code "+e+" "+r)).status=e,o.message||(o.message=r);const s=""+(o.stack||(new Error).stack);try{Object.defineProperty(o,"stack",{get:()=>s})}catch(e){}const i=!!o.silent;if(o.silent=!0,Ve())ke.diagnosticTracing&&b("mono_exit called after exit");else{try{ze.onAbort==Ke&&(ze.onAbort=Qe),ze.onExit==Ze&&(ze.onExit=qe),Me&&(globalThis.removeEventListener("unhandledrejection",eo),globalThis.removeEventListener("error",oo)),Pe.runtimeReady?(Pe.jiterpreter_dump_stats&&Pe.jiterpreter_dump_stats(!1),0===e&&(null===(t=ke.config)||void 0===t?void 0:t.interopCleanupOnExit)&&Pe.forceDisposeProxies(!0,!0)):(ke.diagnosticTracing&&b(`abort_startup, reason: ${o}`),function(e){ke.allDownloadsQueued.promise_control.reject(e),ke.allDownloadsFinished.promise_control.reject(e),ke.afterConfigLoaded.promise_control.reject(e),ke.wasmCompilePromise.promise_control.reject(e),ke.runtimeModuleLoaded.promise_control.reject(e),Pe.dotnetReady&&(Pe.dotnetReady.promise_control.reject(e),Pe.afterInstantiateWasm.promise_control.reject(e),Pe.afterPreRun.promise_control.reject(e),Pe.beforeOnRuntimeInitialized.promise_control.reject(e),Pe.afterOnRuntimeInitialized.promise_control.reject(e),Pe.afterPostRun.promise_control.reject(e))}(o))}catch(e){v("mono_exit A failed",e)}try{i||(function(e,o){if(0!==e&&o){const e=Pe.ExitStatus&&o instanceof Pe.ExitStatus?b:_;"string"==typeof o?e(o):(void 0===o.stack&&(o.stack=(new Error).stack+""),o.message?e(Pe.stringify_as_error_with_stack?Pe.stringify_as_error_with_stack(o.message+"\n"+o.stack):o.message+"\n"+o.stack):e(JSON.stringify(o)))}!Ce&&ke.config&&(ke.config.logExitCode?ke.config.forwardConsole?T("WASM EXIT "+e):y("WASM EXIT "+e):ke.config.forwardConsole&&T())}(e,o),function(e){if(Me&&!Ce&&ke.config&&ke.config.appendElementOnExit&&document){const o=document.createElement("label");o.id="tests_done",0!==e&&(o.style.background="red"),o.innerHTML=""+e,document.body.appendChild(o)}}(e))}catch(e){v("mono_exit B failed",e)}ke.exitCode=e,ke.exitReason||(ke.exitReason=o),!Ce&&Pe.runtimeReady&&ze.runtimeKeepalivePop()}if(ke.config&&ke.config.asyncFlushOnExit&&0===e)throw(async()=>{try{await async function(){if(Ee)try{const e=await import(/*! webpackIgnore: true */"process"),o=e=>new Promise((o,t)=>{e.on("error",t),e.end("","utf8",o)}),t=o(e.stderr),n=o(e.stdout);let r;const s=new Promise(e=>{r=setTimeout(()=>e("timeout"),1e3)});await Promise.race([Promise.all([n,t]),s]),clearTimeout(r)}catch(e){_(`flushing std* streams failed: ${e}`)}}()}finally{Ye(e,o)}})(),o;Ye(e,o)}function Ye(e,o){if(Pe.runtimeReady&&Pe.nativeExit)try{Pe.nativeExit(e)}catch(e){!Pe.ExitStatus||e instanceof Pe.ExitStatus||v("set_exit_code_and_quit_now failed: "+e.toString())}if(0!==e||!Me)throw Ee?process.exit(e):Pe.quit&&Pe.quit(e,o),o}function eo(e){to(e,e.reason,"rejection")}function oo(e){to(e,e.error,"error")}function to(e,o,t){e.preventDefault();try{o||(o=new Error("Unhandled "+t)),void 0===o.stack&&(o.stack=(new Error).stack),o.stack=o.stack+"",o.silent||(_("Unhandled error:",o),Xe(1,o))}catch(e){}}!function(n){if(Le)throw new Error("Loader module already loaded");Le=!0,Pe=n.runtimeHelpers,ke=n.loaderHelpers,Ie=n.diagnosticHelpers,Oe=n.api,$e=n.internal,Object.assign(Oe,{INTERNAL:$e,invokeLibraryInitializers:be}),Object.assign(n.module,{config:ye(Ne,{environmentVariables:{}})});const a={mono_wasm_bindings_is_ready:!1,config:n.module.config,diagnosticTracing:!1,nativeAbort:e=>{throw e||new Error("abort")},nativeExit:e=>{throw new Error("exit:"+e)}},l={gitHash:"297acf930fb0f5c07fd4e51d78e521b4ad2e5d1f",config:n.module.config,diagnosticTracing:!1,maxParallelDownloads:16,enableDownloadRetry:!0,_loaded_files:[],loadedFiles:[],loadedAssemblies:[],libraryInitializers:[],workerNextNumber:1,actual_downloaded_assets_count:0,actual_instantiated_assets_count:0,expected_downloaded_assets_count:0,expected_instantiated_assets_count:0,afterConfigLoaded:r(),allDownloadsQueued:r(),allDownloadsFinished:r(),wasmCompilePromise:r(),runtimeModuleLoaded:r(),loadingWorkers:r(),is_exited:Ve,is_runtime_running:Be,assert_runtime_running:Je,mono_exit:Xe,createPromiseController:r,getPromiseController:s,assertIsControllablePromise:i,mono_download_assets:oe,resolve_single_asset_path:Y,setup_proxy_console:x,set_thread_prefix:h,installUnhandledErrorHandler:He,retrieve_asset_download:re,invokeLibraryInitializers:be,isDebuggingSupported:Re,exceptionsFinal:e,simd:t,relaxedSimd:o};Object.assign(Pe,a),Object.assign(ke,l)}(Fe);let no,ro,so,io=!1,ao=!1;async function lo(e){if(!ao){if(ao=!0,Me&&ke.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),ze||We(!1,"Null moduleConfig"),ke.config||We(!1,"Null moduleConfig.config"),"function"==typeof e){const o=e(Fe.api);if(o.ready)throw new Error("Module.ready couldn't be redefined.");Object.assign(ze,o),ve(ze,o)}else{if("object"!=typeof e)throw new Error("Can't use moduleFactory callback of createDotnetRuntime function.");ve(ze,e)}await S(ze)}}async function co(e){return await lo(e),ke.config.exitOnUnhandledError&&He(),Ge(),async function(){var e;await Te(ze),ne();const o=uo();(async function(){try{const e=Y("dotnetwasm");await se(e),e&&e.pendingDownloadInternal&&e.pendingDownloadInternal.response||We(!1,"Can't load dotnet.native.wasm");const o=await e.pendingDownloadInternal.response,t=o.headers&&o.headers.get?o.headers.get("Content-Type"):void 0;let n;if("function"==typeof WebAssembly.compileStreaming&&"application/wasm"===t)n=await WebAssembly.compileStreaming(o);else{Me&&"application/wasm"!==t&&v('WebAssembly resource does not have the expected content type "application/wasm", so falling back to slower ArrayBuffer instantiation.');const e=await o.arrayBuffer();ke.diagnosticTracing&&b("instantiate_wasm_module buffered"),n=Se?await Promise.resolve(new WebAssembly.Module(e)):await WebAssembly.compile(e)}e.pendingDownloadInternal=null,e.pendingDownload=null,e.buffer=null,e.moduleExports=null,ke.wasmCompilePromise.promise_control.resolve(n)}catch(e){ke.wasmCompilePromise.promise_control.reject(e)}})(),setTimeout(async()=>{try{D(),await oe()}catch(e){Xe(1,e)}},0);const t=await Promise.all(o);return await fo(t),await Pe.dotnetReady.promise,await he(null===(e=ke.config.resources)||void 0===e?void 0:e.modulesAfterRuntimeReady),await be("onRuntimeReady",[Fe.api]),Oe}()}function uo(){const e=Y("js-module-runtime"),o=Y("js-module-native");if(no&&ro)return[no,ro,so];"object"==typeof e.moduleExports?no=e.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${e.resolvedUrl}' for ${e.name}`),no=import(/*! webpackIgnore: true */e.resolvedUrl)),"object"==typeof o.moduleExports?ro=o.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${o.resolvedUrl}' for ${o.name}`),ro=import(/*! webpackIgnore: true */o.resolvedUrl));const t=X("js-module-diagnostics");return t&&("object"==typeof t.moduleExports?so=t.moduleExports:(ke.diagnosticTracing&&b(`Attempting to import '${t.resolvedUrl}' for ${t.name}`),so=import(/*! webpackIgnore: true */t.resolvedUrl))),[no,ro,so]}async function fo(e){const{initializeExports:o,initializeReplacements:t,configureRuntimeStartup:n,configureEmscriptenStartup:r,configureWorkerStartup:s,setRuntimeGlobals:i,passEmscriptenInternals:a}=e[0],{default:l}=e[1],c=e[2];i(Fe),o(Fe),c&&c.setRuntimeGlobals(Fe),await n(ze),ke.runtimeModuleLoaded.promise_control.resolve(),l(()=>(Object.assign(ze,{__dotnet_runtime:{initializeReplacements:t,configureEmscriptenStartup:r,configureWorkerStartup:s,passEmscriptenInternals:a}}),ze)).catch(e=>{if(e.message&&e.message.toLowerCase().includes("out of memory"))throw new Error(".NET runtime has failed to start, because too much memory was requested. Please decrease the memory by adjusting EmccMaximumHeapSize.");throw e})}Ce&&async function(){(function(){const e=new MessageChannel,o=e.port1,t=e.port2;o.addEventListener("message",e=>{!function(e){const o=JSON.parse(e.config),t=JSON.parse(e.monoThreadInfo);ze.config=o,ze.wasmModule=e.wasmModule,ze.wasmMemory=e.wasmMemory,ze.handlers=e.handlers,io?ke.diagnosticTracing&&b("mono config already received"):(ye(ke.config,o),Pe.monoThreadInfo=t,Ae(),ke.diagnosticTracing&&b("mono config received"),io=!0,ke.afterConfigLoaded.promise_control.resolve(ke.config),Me&&o.forwardConsole&&void 0!==globalThis.WebSocket&&ke.setup_proxy_console("worker-idle",console,globalThis.location.origin))}(e.data),o.close(),t.close()},{once:!0}),o.start(),self.postMessage({[a]:{monoCmd:"preload",port:t}},[t])})(),await ke.afterConfigLoaded.promise,function(){const e=ke.config;e.assets||We(!1,"config.assets must be defined");for(const o of e.assets)K(o),q[o.behavior]&&N.push(o)}();const e=uo(),o=await Promise.all(e);return globalThis.name="em-pthread",await fo(o),ke.config.exitOnUnhandledError&&He(),Ge(),Me&&ke.config.forwardConsole&&void 0!==globalThis.WebSocket&&x("main",globalThis.console,globalThis.location.origin),await S(ze),await oe(),self.dispatchEvent(new MessageEvent("message",{data:{cmd:1,handlers:ze.handlers,wasmMemory:ze.wasmMemory,wasmModule:ze.wasmModule}})),ze}().catch(e=>Xe(1,e));const mo=new class{withModuleConfig(e){try{return ve(ze,e),this}catch(e){throw Xe(1,e),e}}withInterpreterPgo(e,o){try{return ye(Ne,{interpreterPgo:e,interpreterPgoSaveDelay:o}),Ne.runtimeOptions?Ne.runtimeOptions.push("--interp-pgo-recording"):Ne.runtimeOptions=["--interp-pgo-recording"],this}catch(e){throw Xe(1,e),e}}withConfig(e){try{return ye(Ne,e),this}catch(e){throw Xe(1,e),e}}withConfigSrc(e){return this}withVirtualWorkingDirectory(e){try{return e&&"string"==typeof e||We(!1,"must be directory path"),ye(Ne,{virtualWorkingDirectory:e}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariable(e,o){try{const t={};return t[e]=o,ye(Ne,{environmentVariables:t}),this}catch(e){throw Xe(1,e),e}}withEnvironmentVariables(e){try{return e&&"object"==typeof e||We(!1,"must be dictionary object"),ye(Ne,{environmentVariables:e}),this}catch(e){throw Xe(1,e),e}}withDiagnosticTracing(e){try{return"boolean"!=typeof e&&We(!1,"must be boolean"),ye(Ne,{diagnosticTracing:e}),this}catch(e){throw Xe(1,e),e}}withDebugging(e){try{return null!=e&&"number"==typeof e||We(!1,"must be number"),ye(Ne,{debugLevel:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArguments(...e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),ye(Ne,{applicationArguments:e}),this}catch(e){throw Xe(1,e),e}}withRuntimeOptions(e){try{return e&&Array.isArray(e)||We(!1,"must be array of strings"),Ne.runtimeOptions?Ne.runtimeOptions.push(...e):Ne.runtimeOptions=e,this}catch(e){throw Xe(1,e),e}}withMainAssembly(e){try{return ye(Ne,{mainAssemblyName:e}),this}catch(e){throw Xe(1,e),e}}withApplicationArgumentsFromQuery(){try{if(!globalThis.window)throw new Error("Missing window to the query parameters from");if(void 0===globalThis.URLSearchParams)throw new Error("URLSearchParams is supported");const e=new URLSearchParams(globalThis.window.location.search).getAll("arg");return this.withApplicationArguments(...e)}catch(e){throw Xe(1,e),e}}withApplicationEnvironment(e){try{return ye(Ne,{applicationEnvironment:e}),this}catch(e){throw Xe(1,e),e}}withApplicationCulture(e){try{return ye(Ne,{applicationCulture:e}),this}catch(e){throw Xe(1,e),e}}withResourceLoader(e){try{return ke.loadBootResource=e,this}catch(e){throw Xe(1,e),e}}async download(){try{await async function(){lo(ze),await Te(ze),ne(),D(),oe(),await ke.allDownloadsFinished.promise}()}catch(e){throw Xe(1,e),e}}async create(){try{return this.instance||(this.instance=await async function(){return await co(ze),Fe.api}()),this.instance}catch(e){throw Xe(1,e),e}}run(){return this.runMainAndExit()}async runMainAndExit(){try{return ze.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMainAndExit()}catch(e){throw Xe(1,e),e}}async runMain(){try{return ze.config||We(!1,"Null moduleConfig.config"),this.instance||await this.create(),this.instance.runMain()}catch(e){throw Xe(1,e),e}}},go=Xe,po=co;Se||"function"==typeof globalThis.URL||We(!1,"This browser/engine doesn't support URL API. Please use a modern version."),"function"!=typeof globalThis.BigInt64Array&&We(!1,"This browser/engine doesn't support BigInt64Array API. Please use a modern version. See also https://learn.microsoft.com/aspnet/core/blazor/supported-platforms"),globalThis.performance&&"function"==typeof globalThis.performance.now||We(!1,"This browser/engine doesn't support performance.now. Please use a modern version."),Se||globalThis.crypto&&"object"==typeof globalThis.crypto.subtle||We(!1,"This engine doesn't support crypto.subtle. Please use a modern version."),Se||globalThis.crypto&&"function"==typeof globalThis.crypto.getRandomValues||We(!1,"This engine doesn't support crypto.getRandomValues. Please use a modern version."),Ee&&"function"!=typeof process.exit&&We(!1,"This engine doesn't support process.exit. Please use a modern version."),mo.withConfig(/*json-start*/{
  "mainAssemblyName": "Runner.Skia",
  "resources": {
    "hash": "sha256-baBTl/kC2QVuowBwv7PlEcwStY5a8cwQFBF6XpWnP7o=",
    "jsModuleNative": [
      {
        "name": "dotnet.native.js"
      }
    ],
    "jsModuleRuntime": [
      {
        "name": "dotnet.runtime.js"
      }
    ],
    "wasmNative": [
      {
        "name": "dotnet.native.wasm",
        "hash": "sha256-SLBlymlmczWe/4JMlqyCphLTMawKZ+0WWRimRsA1Kcg="
      }
    ],
    "icu": [
      {
        "virtualPath": "icudt_CJK.dat",
        "name": "icudt_CJK.dat",
        "hash": "sha256-eZuX0pntrUwNrAmFCMwpxJjFA3/Myi/rW2x9mEZ+Mbg="
      },
      {
        "virtualPath": "icudt_EFIGS.dat",
        "name": "icudt_EFIGS.dat",
        "hash": "sha256-SQcxb+bdx2UXUCU9tFdOWCr4Ctk64xghCnr0JGLWWKQ="
      },
      {
        "virtualPath": "icudt_no_CJK.dat",
        "name": "icudt_no_CJK.dat",
        "hash": "sha256-T8YllylpxyWp9Aq4AiF+BMAxKXqYyzWB9RA5RqY19vs="
      }
    ],
    "coreAssembly": [
      {
        "payloadSize": 80464,
        "virtualPath": "System.Runtime.InteropServices.JavaScript.wasm",
        "name": "System.Runtime.InteropServices.JavaScript.wasm",
        "hash": "sha256-837/pYCcCyG211ihuiLLu5r3188vAADAi0yd5DykD5E="
      },
      {
        "payloadSize": 5412432,
        "virtualPath": "System.Private.CoreLib.wasm",
        "name": "System.Private.CoreLib.wasm",
        "hash": "sha256-SLqkvMoC8pMigajMWVibrzztLIhs4JU+/Eq8eQ2bcNg="
      }
    ],
    "assembly": [
      {
        "payloadSize": 7972432,
        "virtualPath": "DocumentFormat.OpenXml.wasm",
        "name": "DocumentFormat.OpenXml.wasm",
        "hash": "sha256-cbEHqPjSLHUr+jumgfwlg5HCJAuLFq0VxFcfXk+jAu0="
      },
      {
        "payloadSize": 466000,
        "virtualPath": "DocumentFormat.OpenXml.Framework.wasm",
        "name": "DocumentFormat.OpenXml.Framework.wasm",
        "hash": "sha256-rY3D0dTcsSmx8N7eNzrFf9FsHKA3Na5FVgRyTgbP6Ng="
      },
      {
        "payloadSize": 30288,
        "virtualPath": "ExcelNumberFormat.wasm",
        "name": "ExcelNumberFormat.wasm",
        "hash": "sha256-BgtlzHk2zBHKIzFujP2j/DxKTiRcdSHn8TL2cYyS/kE="
      },
      {
        "payloadSize": 134736,
        "virtualPath": "HarfBuzzSharp.wasm",
        "name": "HarfBuzzSharp.wasm",
        "hash": "sha256-s8QAMWZ5pYwJzrKSq8h9FIyKZgCCTVixvikvZsrtPVI="
      },
      {
        "payloadSize": 34384,
        "virtualPath": "Microsoft.Extensions.Configuration.wasm",
        "name": "Microsoft.Extensions.Configuration.wasm",
        "hash": "sha256-ZQaMwz+B8lBbLnAzfJQ+wApCDgi0GENGxEinAbBPb9w="
      },
      {
        "payloadSize": 86608,
        "virtualPath": "Microsoft.Extensions.DependencyInjection.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.wasm",
        "hash": "sha256-FEJ0AI7EZyQKyR/RCmUGe/cX62fjrRMMNJ8U/e16aNM="
      },
      {
        "payloadSize": 41040,
        "virtualPath": "Microsoft.Extensions.Logging.wasm",
        "name": "Microsoft.Extensions.Logging.wasm",
        "hash": "sha256-6M/X94so6mDJTi24LtTG+4NfmoTOBr9JRMGR+1PYIe8="
      },
      {
        "payloadSize": 67664,
        "virtualPath": "Microsoft.JSInterop.wasm",
        "name": "Microsoft.JSInterop.wasm",
        "hash": "sha256-ZLnM8EPLOmcOVulO7qjanoihqZacece0sRoSgjGKI5s="
      },
      {
        "payloadSize": 1687632,
        "virtualPath": "Microsoft.Maui.Controls.wasm",
        "name": "Microsoft.Maui.Controls.wasm",
        "hash": "sha256-CwWYZxPOxuR3j8jr7OHwjMT0ix60yrAdFsHaNKcKMCo="
      },
      {
        "payloadSize": 36944,
        "virtualPath": "Microsoft.Maui.Controls.Maps.wasm",
        "name": "Microsoft.Maui.Controls.Maps.wasm",
        "hash": "sha256-WCyxiQFSVpWgmkpsBbpRTFT0uSzg0moBbmwcVtLXwXs="
      },
      {
        "payloadSize": 138832,
        "virtualPath": "Microsoft.Maui.Controls.Xaml.wasm",
        "name": "Microsoft.Maui.Controls.Xaml.wasm",
        "hash": "sha256-Y4qHLU2LCmLPUX32bxBWojhMipV1ONSPELeelCBEf1M="
      },
      {
        "payloadSize": 540240,
        "virtualPath": "Microsoft.Maui.wasm",
        "name": "Microsoft.Maui.wasm",
        "hash": "sha256-nPtw4tl3H4la5Qz+0EQPFUqchDFVVaK+rgsKKE0N/Y0="
      },
      {
        "payloadSize": 225360,
        "virtualPath": "Microsoft.Maui.Essentials.wasm",
        "name": "Microsoft.Maui.Essentials.wasm",
        "hash": "sha256-RNM92fEPg/gPquMP8YM9H2IXh4YGvaudXe8qAY2PE0A="
      },
      {
        "payloadSize": 169552,
        "virtualPath": "Microsoft.Maui.Graphics.wasm",
        "name": "Microsoft.Maui.Graphics.wasm",
        "hash": "sha256-eg6yRG9w0NqLYbF9xNxN0clNwzorun7xp/T72wF6maQ="
      },
      {
        "payloadSize": 37968,
        "virtualPath": "Microsoft.Maui.Graphics.Skia.wasm",
        "name": "Microsoft.Maui.Graphics.Skia.wasm",
        "hash": "sha256-/IYDP9Tqqgpl7ZzpPWkEBa0HKq+Wqx0Vi71muiHlbZ4="
      },
      {
        "payloadSize": 34896,
        "virtualPath": "Microsoft.Maui.Maps.wasm",
        "name": "Microsoft.Maui.Maps.wasm",
        "hash": "sha256-8FmCSSY7KIcBSZQ0c1f4q/CbRBTIvHZPprSrZoyPay0="
      },
      {
        "payloadSize": 39504,
        "virtualPath": "Mono.Cecil.Mdb.wasm",
        "name": "Mono.Cecil.Mdb.wasm",
        "hash": "sha256-SMTiLVcW41DIUR+0JOvQHpyc+ito8T597RDZi6qoCjU="
      },
      {
        "payloadSize": 89680,
        "virtualPath": "Mono.Cecil.Pdb.wasm",
        "name": "Mono.Cecil.Pdb.wasm",
        "hash": "sha256-7gnVqO5gRHe08IHiWwGPGSqGL89HVMOuiw2qZAgQ9ME="
      },
      {
        "payloadSize": 26704,
        "virtualPath": "Mono.Cecil.Rocks.wasm",
        "name": "Mono.Cecil.Rocks.wasm",
        "hash": "sha256-IfX9vL7k6Lljl7waehXwtBP9DKd1DXnuqIjXx/PSLCQ="
      },
      {
        "payloadSize": 361040,
        "virtualPath": "Mono.Cecil.wasm",
        "name": "Mono.Cecil.wasm",
        "hash": "sha256-8sgO/Qmau+qZ8uIf9BcON8tWqAd9PFAZg3gLc0iFk2Y="
      },
      {
        "payloadSize": 53840,
        "virtualPath": "Shiny.Controls.Analysis.Shared.wasm",
        "name": "Shiny.Controls.Analysis.Shared.wasm",
        "hash": "sha256-DBKkAVfZN8IzxhLnnQFjcpuXtZukluZ9MrGl3rh9QHw="
      },
      {
        "payloadSize": 58448,
        "virtualPath": "Shiny.Controls.Camera.Shared.wasm",
        "name": "Shiny.Controls.Camera.Shared.wasm",
        "hash": "sha256-AR8bkp+3LRFuxJHZU2rd2124JjtEGNuVxVYox6M7Y5g="
      },
      {
        "payloadSize": 84048,
        "virtualPath": "Shiny.Controls.Gantt.Shared.wasm",
        "name": "Shiny.Controls.Gantt.Shared.wasm",
        "hash": "sha256-g+7Irr57N0SvRrwySBZKX2UvVpXQO69iVLoqxTPZn/c="
      },
      {
        "payloadSize": 18000,
        "virtualPath": "Shiny.Controls.Gauge.Shared.wasm",
        "name": "Shiny.Controls.Gauge.Shared.wasm",
        "hash": "sha256-mnpMu1vRgTD8NJ+FElhEIbXZS4IKs4CxvY8B9McgK0o="
      },
      {
        "payloadSize": 61520,
        "virtualPath": "Shiny.Controls.Keyboard.Shared.wasm",
        "name": "Shiny.Controls.Keyboard.Shared.wasm",
        "hash": "sha256-jFf36t5lfcxFuMqGCKOGfhA06dfj1gvpAVkivkxYgng="
      },
      {
        "payloadSize": 77904,
        "virtualPath": "Shiny.Controls.Keyframe.Shared.wasm",
        "name": "Shiny.Controls.Keyframe.Shared.wasm",
        "hash": "sha256-kfd2nY3QZikd+e5ELSeeKf9JqI/v85GpA+YyAzI+pQ4="
      },
      {
        "payloadSize": 13392,
        "virtualPath": "Shiny.Controls.MediaElement.Shared.wasm",
        "name": "Shiny.Controls.MediaElement.Shared.wasm",
        "hash": "sha256-ryjdc46ur1umNTPch3U6l09AcuM9whnziNekrQoXJIE="
      },
      {
        "payloadSize": 159824,
        "virtualPath": "Shiny.Controls.MotionIcons.Shared.wasm",
        "name": "Shiny.Controls.MotionIcons.Shared.wasm",
        "hash": "sha256-2T0NsOZkpiUaScw1uJD9Rv3r5abusDUTNwlipTKht6M="
      },
      {
        "payloadSize": 2293328,
        "virtualPath": "Shiny.Controls.Office.Shared.wasm",
        "name": "Shiny.Controls.Office.Shared.wasm",
        "hash": "sha256-9PW+S3FVqsQvfPYONvHYxS5mUJT9LdlQspRLR1vnmdc="
      },
      {
        "payloadSize": 226896,
        "virtualPath": "Shiny.Controls.Office.Skia.wasm",
        "name": "Shiny.Controls.Office.Skia.wasm",
        "hash": "sha256-04Uy9KaTfn0gmMUzFnlTUeEpNWH41jxHejy1C55eioM="
      },
      {
        "payloadSize": 37456,
        "virtualPath": "Shiny.Controls.RangePickers.Shared.wasm",
        "name": "Shiny.Controls.RangePickers.Shared.wasm",
        "hash": "sha256-KVZrRMOai6UHEC8WMg92YYkY66OFISoU8PDRe978Xps="
      },
      {
        "payloadSize": 111696,
        "virtualPath": "Shiny.Core.wasm",
        "name": "Shiny.Core.wasm",
        "hash": "sha256-8QSjkLM7xM/g0737wsUpF3Ca0U7N4Uqp3CxviU+uwLc="
      },
      {
        "payloadSize": 18000,
        "virtualPath": "Shiny.Extensions.DependencyInjection.wasm",
        "name": "Shiny.Extensions.DependencyInjection.wasm",
        "hash": "sha256-P/BwPfSnRfO/riuWrTIdACfjm5gbXLkWG6olerb+YOQ="
      },
      {
        "payloadSize": 20048,
        "virtualPath": "Shiny.Extensions.Serialization.wasm",
        "name": "Shiny.Extensions.Serialization.wasm",
        "hash": "sha256-38LUjxEqAUgE2gc1AV2bXcdcpc9xkpDEcnoFbrz9xOs="
      },
      {
        "payloadSize": 37456,
        "virtualPath": "Shiny.Extensions.Stores.wasm",
        "name": "Shiny.Extensions.Stores.wasm",
        "hash": "sha256-baaKWziN9brqoWz1pEbMqdjlP3/wLvK4kAhcD1YxmAM="
      },
      {
        "payloadSize": 6736,
        "virtualPath": "Shiny.Hosting.Maui.wasm",
        "name": "Shiny.Hosting.Maui.wasm",
        "hash": "sha256-NSbf3LGx3tc/5pNxE1fPjBCSR59nuILkl4fj8R7x9F4="
      },
      {
        "payloadSize": 3052112,
        "virtualPath": "Shiny.Maui.Controls.wasm",
        "name": "Shiny.Maui.Controls.wasm",
        "hash": "sha256-Bbf55e69bPg3trYAiYNEy6hsAJP8+lUhFjSTc2L7HkM="
      },
      {
        "payloadSize": 49744,
        "virtualPath": "Shiny.Maui.Controls.Analysis.wasm",
        "name": "Shiny.Maui.Controls.Analysis.wasm",
        "hash": "sha256-m9rGGvj9VxBdfUqvUkl+ahtbO0vFdQhIf2ORGJxX7HU="
      },
      {
        "payloadSize": 138320,
        "virtualPath": "Shiny.Maui.Controls.Camera.wasm",
        "name": "Shiny.Maui.Controls.Camera.wasm",
        "hash": "sha256-R4s2qz39JSOsP96uQSCDzdDb1SKqxDcIE3uUrlbQpt4="
      },
      {
        "payloadSize": 320080,
        "virtualPath": "Shiny.Maui.Controls.Desktop.wasm",
        "name": "Shiny.Maui.Controls.Desktop.wasm",
        "hash": "sha256-YSxN0+PgFlNhz5cSF8drPZxHjS73kUGxIbHUhQQ5vbU="
      },
      {
        "payloadSize": 75856,
        "virtualPath": "Shiny.Maui.Controls.MediaElement.wasm",
        "name": "Shiny.Maui.Controls.MediaElement.wasm",
        "hash": "sha256-nyastagA2jlXDPc4Ddms+yuBTPu9kNRzEiNwLrZcWdk="
      },
      {
        "payloadSize": 699984,
        "virtualPath": "Shiny.Maui.Controls.Office.wasm",
        "name": "Shiny.Maui.Controls.Office.wasm",
        "hash": "sha256-pdJ2wHwzGWBmK1BTw48kXjCLsldjnX77G/MxV6K95rc="
      },
      {
        "payloadSize": 168528,
        "virtualPath": "Shiny.Maui.Shell.wasm",
        "name": "Shiny.Maui.Shell.wasm",
        "hash": "sha256-drqkDbVkFWeC+BPqxroT+zSD7kaF1gRez+u0/e1xNLI="
      },
      {
        "payloadSize": 584272,
        "virtualPath": "SkiaSharp.wasm",
        "name": "SkiaSharp.wasm",
        "hash": "sha256-Us1RFMci7BDJN/lMWhTROncIorxTchVZbtxAWpEoRw0="
      },
      {
        "payloadSize": 14416,
        "virtualPath": "SkiaSharp.HarfBuzz.wasm",
        "name": "SkiaSharp.HarfBuzz.wasm",
        "hash": "sha256-uPcxGyweFSisRtxwEuouSe6BZli8sqQsle7jALFgOJ0="
      },
      {
        "payloadSize": 18512,
        "virtualPath": "SkiaSharp.Views.Maui.Controls.wasm",
        "name": "SkiaSharp.Views.Maui.Controls.wasm",
        "hash": "sha256-eKbqiWmFDOtn2xVWeDEkLHyiTfF/qrUTJBirHywClfU="
      },
      {
        "payloadSize": 16976,
        "virtualPath": "SkiaSharp.Views.Maui.Core.wasm",
        "name": "SkiaSharp.Views.Maui.Core.wasm",
        "hash": "sha256-cuNCOi2cleGd2M2yK7K32exwFipgcQ4o79Y1Uh99TO4="
      },
      {
        "payloadSize": 148560,
        "virtualPath": "System.IO.Packaging.wasm",
        "name": "System.IO.Packaging.wasm",
        "hash": "sha256-XmxRWVMM0OUKNqmnl9x6+orsl83bLuzQKe/mU2b8ptg="
      },
      {
        "payloadSize": 396368,
        "virtualPath": "ZstdSharp.wasm",
        "name": "ZstdSharp.wasm",
        "hash": "sha256-WWRkbN2SHkNCNUhrGAtH9MwYR2zOVo3yCzmbfSMfgJo="
      },
      {
        "payloadSize": 515664,
        "virtualPath": "zxing.wasm",
        "name": "zxing.wasm",
        "hash": "sha256-b//Hi+0+jC3+vJNEtqUPIc7gkBCWf0fV1q4zHJnXG+c="
      },
      {
        "payloadSize": 300624,
        "virtualPath": "Microsoft.CSharp.wasm",
        "name": "Microsoft.CSharp.wasm",
        "hash": "sha256-0NPLZ4kE9BQ2OaNu2gh6hZTMJwxZEwdhPL8b5wRoVds="
      },
      {
        "payloadSize": 32848,
        "virtualPath": "Microsoft.Extensions.Caching.Abstractions.wasm",
        "name": "Microsoft.Extensions.Caching.Abstractions.wasm",
        "hash": "sha256-9J7ax+L0dQ8VNbJ9wQa4/hWHo2Zp+zQNl7KxhGqKLhU="
      },
      {
        "payloadSize": 16464,
        "virtualPath": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "name": "Microsoft.Extensions.Configuration.Abstractions.wasm",
        "hash": "sha256-S1bLHT5G1gydX/bZ+wL3Ec/MFla9hRE19jv5pRr+WsI="
      },
      {
        "payloadSize": 57424,
        "virtualPath": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "name": "Microsoft.Extensions.DependencyInjection.Abstractions.wasm",
        "hash": "sha256-A9H2lNpT5LgYVksCwkcJLm4Xbh+BlbdUA1IFjb7Yeig="
      },
      {
        "payloadSize": 17488,
        "virtualPath": "Microsoft.Extensions.Diagnostics.Abstractions.wasm",
        "name": "Microsoft.Extensions.Diagnostics.Abstractions.wasm",
        "hash": "sha256-ptpsxTSAZV8eeOuZ5JBZlFYef8rpz7L+1bb1rrqc8ME="
      },
      {
        "payloadSize": 11344,
        "virtualPath": "Microsoft.Extensions.FileProviders.Abstractions.wasm",
        "name": "Microsoft.Extensions.FileProviders.Abstractions.wasm",
        "hash": "sha256-pm/UlHKYTa0MR66RzFHOcDjunbZZD0SFqJfIiTrlafI="
      },
      {
        "payloadSize": 21584,
        "virtualPath": "Microsoft.Extensions.Hosting.Abstractions.wasm",
        "name": "Microsoft.Extensions.Hosting.Abstractions.wasm",
        "hash": "sha256-6KTi7XSetncK3IWBIlIGHd1HRwfiDBkcEzCg1yG6174="
      },
      {
        "payloadSize": 56400,
        "virtualPath": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "name": "Microsoft.Extensions.Logging.Abstractions.wasm",
        "hash": "sha256-AKKgDitRWaOE/dfd4TGdVoj1UFWDQjE4n2oM9PYrams="
      },
      {
        "payloadSize": 97872,
        "virtualPath": "Microsoft.Extensions.Options.wasm",
        "name": "Microsoft.Extensions.Options.wasm",
        "hash": "sha256-9q0IWDCY2KuSgvNlUJlul1gBB5j5ymJCdl5EJZmBtnU="
      },
      {
        "payloadSize": 35408,
        "virtualPath": "Microsoft.Extensions.Primitives.wasm",
        "name": "Microsoft.Extensions.Primitives.wasm",
        "hash": "sha256-hC/FEJ8CJ60guV8fqHSrBialdB+EeA4XykU41qTMn/w="
      },
      {
        "payloadSize": 418384,
        "virtualPath": "Microsoft.VisualBasic.Core.wasm",
        "name": "Microsoft.VisualBasic.Core.wasm",
        "hash": "sha256-PrxO3N6JI8GjJnmc2msGgSqGa+qYiPZ8WqYupfV9/ss="
      },
      {
        "payloadSize": 6736,
        "virtualPath": "Microsoft.VisualBasic.wasm",
        "name": "Microsoft.VisualBasic.wasm",
        "hash": "sha256-Xn5Puf6Al0ujUR+G3dY3hzDYS76EXv68xwIyI+KDNZM="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "Microsoft.Win32.Primitives.wasm",
        "name": "Microsoft.Win32.Primitives.wasm",
        "hash": "sha256-KPKt4Xc2PPw/pJ8oxmM3qyYTLHy40rQuKE1nM6FxO1I="
      },
      {
        "payloadSize": 22608,
        "virtualPath": "Microsoft.Win32.Registry.wasm",
        "name": "Microsoft.Win32.Registry.wasm",
        "hash": "sha256-RuC1O/ZTLqzkSzeuHwAneGkqFjgQ4Pe5UV4NFa9T51E="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.AppContext.wasm",
        "name": "System.AppContext.wasm",
        "hash": "sha256-FwYzr/HE2EeXMo2jaeOgmqwn6I+tUZahrUJN0kTNXzs="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Buffers.wasm",
        "name": "System.Buffers.wasm",
        "hash": "sha256-Bepey2yzvnZrZS2fhgdypPArD4WCL1eXTU1hH6+UC/k="
      },
      {
        "payloadSize": 53328,
        "virtualPath": "System.Collections.Concurrent.wasm",
        "name": "System.Collections.Concurrent.wasm",
        "hash": "sha256-udWPFpbWlF88JKkrnMyutoCPeZtNnIkTx/hEQnbcZ8c="
      },
      {
        "payloadSize": 242256,
        "virtualPath": "System.Collections.Immutable.wasm",
        "name": "System.Collections.Immutable.wasm",
        "hash": "sha256-pR+mZAvS4fxkHl2uNA9yZ2MYZSpgMm0XeZd9sQ2jM2M="
      },
      {
        "payloadSize": 37456,
        "virtualPath": "System.Collections.NonGeneric.wasm",
        "name": "System.Collections.NonGeneric.wasm",
        "hash": "sha256-0nNI661rsvGFohc6226vgIz4gp3SW0iIdBmS9PRKXUw="
      },
      {
        "payloadSize": 37456,
        "virtualPath": "System.Collections.Specialized.wasm",
        "name": "System.Collections.Specialized.wasm",
        "hash": "sha256-nNnRM4XSkLPbeB2FU+WkG5e3fMVGlCp/3A0+iVo/bXg="
      },
      {
        "payloadSize": 102480,
        "virtualPath": "System.Collections.wasm",
        "name": "System.Collections.wasm",
        "hash": "sha256-j5FWPg78kdV/irMkN/a9Hul+XzxOiw0E0LqUsXtlBlI="
      },
      {
        "payloadSize": 109136,
        "virtualPath": "System.ComponentModel.Annotations.wasm",
        "name": "System.ComponentModel.Annotations.wasm",
        "hash": "sha256-D8/wiGEr02FavcWX+/zIXepD7KcXuGeKh1qjL5llKtw="
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.ComponentModel.DataAnnotations.wasm",
        "name": "System.ComponentModel.DataAnnotations.wasm",
        "hash": "sha256-XG6fnafukVMgSrczsbOioEt6nssqOUN+qC6g6e0VAOk="
      },
      {
        "payloadSize": 15952,
        "virtualPath": "System.ComponentModel.EventBasedAsync.wasm",
        "name": "System.ComponentModel.EventBasedAsync.wasm",
        "hash": "sha256-80dAxEoAcLpzzuDNEjyOKba2Mwtl7PAcXTeuYMNc+6k="
      },
      {
        "payloadSize": 31824,
        "virtualPath": "System.ComponentModel.Primitives.wasm",
        "name": "System.ComponentModel.Primitives.wasm",
        "hash": "sha256-Bfjz6nRgx113FuriRkaBykevaBfl0yr+29M3lXbWgWs="
      },
      {
        "payloadSize": 307280,
        "virtualPath": "System.ComponentModel.TypeConverter.wasm",
        "name": "System.ComponentModel.TypeConverter.wasm",
        "hash": "sha256-vzI5K7pxJdneWftxJT0Ykx1RSK//5DENcBtTSKtKMRI="
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.ComponentModel.wasm",
        "name": "System.ComponentModel.wasm",
        "hash": "sha256-hJAp4YkPxz7/ka1jCQNiRN1m9Jn0WaPEMEzS8qlrQXQ="
      },
      {
        "payloadSize": 8784,
        "virtualPath": "System.Configuration.wasm",
        "name": "System.Configuration.wasm",
        "hash": "sha256-d5itzP7s6tFm83lV1OEIBoEzEJPfrhR8Ws78tB1dq8k="
      },
      {
        "payloadSize": 43088,
        "virtualPath": "System.Console.wasm",
        "name": "System.Console.wasm",
        "hash": "sha256-wUuQHqYEE70QCaL7xHMGtfuHU54LKZWGTEC0CJIA+JM="
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.Core.wasm",
        "name": "System.Core.wasm",
        "hash": "sha256-bGygeNKDZ+N9tqHVmirIuq01eGHkHDEniyT510iRLpE="
      },
      {
        "payloadSize": 1007184,
        "virtualPath": "System.Data.Common.wasm",
        "name": "System.Data.Common.wasm",
        "hash": "sha256-ThW+GEOBdAGr2jgj+UoWW4TWsq2J5as8lwnV7GMQ6go="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Data.DataSetExtensions.wasm",
        "name": "System.Data.DataSetExtensions.wasm",
        "hash": "sha256-O4Lu0yAtccpmVCTX10NMktWkyTVGSx5zVfl6sLL5bXA="
      },
      {
        "payloadSize": 14928,
        "virtualPath": "System.Data.wasm",
        "name": "System.Data.wasm",
        "hash": "sha256-H7XnrUjWPt0UF1jktJy0SJYOOkG9QCLWhsgxsND74Ck="
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Diagnostics.Contracts.wasm",
        "name": "System.Diagnostics.Contracts.wasm",
        "hash": "sha256-VguMGR/TC7QXX+3bHcecy8zkN3Ec1Ss158XbU+ZjgDk="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Diagnostics.Debug.wasm",
        "name": "System.Diagnostics.Debug.wasm",
        "hash": "sha256-/TdXrWpQ7/A3K/k854gs07qtHTKZ5EtRO6A2Vw+rfBc="
      },
      {
        "payloadSize": 198224,
        "virtualPath": "System.Diagnostics.DiagnosticSource.wasm",
        "name": "System.Diagnostics.DiagnosticSource.wasm",
        "hash": "sha256-O4RWX3nj9APqW2vYQ1GZ+KRWoWf85Sqyw9GQ2lTZQbs="
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.Diagnostics.FileVersionInfo.wasm",
        "name": "System.Diagnostics.FileVersionInfo.wasm",
        "hash": "sha256-nNwkjpYcSCNSQ0FQxiZ6zaijh05sxrcMIYqE0rR/9dE="
      },
      {
        "payloadSize": 58448,
        "virtualPath": "System.Diagnostics.Process.wasm",
        "name": "System.Diagnostics.Process.wasm",
        "hash": "sha256-G2kCLMlmb5K+rhLNg3UhoPRNWRTinzPQrvqTwdiOLP0="
      },
      {
        "payloadSize": 15440,
        "virtualPath": "System.Diagnostics.StackTrace.wasm",
        "name": "System.Diagnostics.StackTrace.wasm",
        "hash": "sha256-ZFWDbAJyxm1cgRbkoHSyhh3HWmCQ3vDQiiN9KG9pa40="
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.Diagnostics.TextWriterTraceListener.wasm",
        "name": "System.Diagnostics.TextWriterTraceListener.wasm",
        "hash": "sha256-X7Z38o4SoFDleSl3/gGzFdHZEc8JG3AjvCu4WipF9Cc="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Diagnostics.Tools.wasm",
        "name": "System.Diagnostics.Tools.wasm",
        "hash": "sha256-NnrE4Jjz4vuApF5xSX8knVkGaMYyJs30FiQDM3x2P0k="
      },
      {
        "payloadSize": 48208,
        "virtualPath": "System.Diagnostics.TraceSource.wasm",
        "name": "System.Diagnostics.TraceSource.wasm",
        "hash": "sha256-dgazVBR8JtEC68MqzJnNQhkOhQ7V0GL4ntfCuCIbTWA="
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Diagnostics.Tracing.wasm",
        "name": "System.Diagnostics.Tracing.wasm",
        "hash": "sha256-BVULOztO/NH1rifbDKYjMoyCBHf9vzjSoNiE4D6K7bA="
      },
      {
        "payloadSize": 54352,
        "virtualPath": "System.Drawing.Primitives.wasm",
        "name": "System.Drawing.Primitives.wasm",
        "hash": "sha256-IpcP9X3nY0x8nWAXHC8CI4YdEStp10631dbar15uwiU="
      },
      {
        "payloadSize": 9808,
        "virtualPath": "System.Drawing.wasm",
        "name": "System.Drawing.wasm",
        "hash": "sha256-e+tPOJZQXlKA/uT1+w2jGyaKC6yR9jJJolatRON1/3c="
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Dynamic.Runtime.wasm",
        "name": "System.Dynamic.Runtime.wasm",
        "hash": "sha256-CrhjXVT99prjJbHnuUEbf4DuDN1jP/W+w3jE2n2RN5U="
      },
      {
        "payloadSize": 96848,
        "virtualPath": "System.Formats.Asn1.wasm",
        "name": "System.Formats.Asn1.wasm",
        "hash": "sha256-jzX6ZYhIixmvSb2ABh/UnILhSiqoKtsOS7BoL0RVvFo="
      },
      {
        "payloadSize": 30800,
        "virtualPath": "System.Formats.Tar.wasm",
        "name": "System.Formats.Tar.wasm",
        "hash": "sha256-gHEzhd4Yo08Fk/B5s6YmnDk8rFJMfaKJ4Rh0W9wapz8="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Globalization.Calendars.wasm",
        "name": "System.Globalization.Calendars.wasm",
        "hash": "sha256-Ug73E8VxNw3LQh9Sx/Ef3/1olvR7YyGl6HlI2bPi7QU="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Globalization.Extensions.wasm",
        "name": "System.Globalization.Extensions.wasm",
        "hash": "sha256-EKc+MZjCTrHDjO75131Z3bgwUqXXWrJDmVFklNhAvXo="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Globalization.wasm",
        "name": "System.Globalization.wasm",
        "hash": "sha256-gXgi0WeWGj/s7ZI8YZt1TeJALBiLN6WlpB0oV8jnQc0="
      },
      {
        "payloadSize": 17488,
        "virtualPath": "System.IO.Compression.Brotli.wasm",
        "name": "System.IO.Compression.Brotli.wasm",
        "hash": "sha256-jTWcrqpwCnqyWvR4jd7Ls2VIVViO5Nv5sXXKvfFCHoE="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.Compression.FileSystem.wasm",
        "name": "System.IO.Compression.FileSystem.wasm",
        "hash": "sha256-8CxIkQqn1KblxSnt4mD7A+j4DdUH7Q9f9bqHPHB8PBU="
      },
      {
        "payloadSize": 56400,
        "virtualPath": "System.IO.Compression.ZipFile.wasm",
        "name": "System.IO.Compression.ZipFile.wasm",
        "hash": "sha256-KF4Xus2uWg8VrDHmafrCI8t0665cQ5RJ2gRth2n5vwI="
      },
      {
        "payloadSize": 210512,
        "virtualPath": "System.IO.Compression.wasm",
        "name": "System.IO.Compression.wasm",
        "hash": "sha256-eIpkVellhFiU9fbP2oX9oc4qUPNgs121+UJctjgBH7E="
      },
      {
        "payloadSize": 21584,
        "virtualPath": "System.IO.FileSystem.AccessControl.wasm",
        "name": "System.IO.FileSystem.AccessControl.wasm",
        "hash": "sha256-TiRSrMh32m2ATfVm5AayIDKaQuqS54OG7DzRErmWkgw="
      },
      {
        "payloadSize": 13392,
        "virtualPath": "System.IO.FileSystem.DriveInfo.wasm",
        "name": "System.IO.FileSystem.DriveInfo.wasm",
        "hash": "sha256-1bjef+ilq1FQ4iHRh8aoHl3+7NMEnMtefV65aD0Xvv8="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.IO.FileSystem.Primitives.wasm",
        "name": "System.IO.FileSystem.Primitives.wasm",
        "hash": "sha256-Ng+4vQZwhPvSlHjRkDxX/DP/y/nn2f+7NXd7RPHo6HI="
      },
      {
        "payloadSize": 22608,
        "virtualPath": "System.IO.FileSystem.Watcher.wasm",
        "name": "System.IO.FileSystem.Watcher.wasm",
        "hash": "sha256-9vaB+nKf5VufSmdp7I1Mx3Hzu5xvbaSHF2fIU/djelE="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.IO.FileSystem.wasm",
        "name": "System.IO.FileSystem.wasm",
        "hash": "sha256-vDu8pX+mLya3N5D16gG55TaowaPgGNq+ylN7FNRrOJI="
      },
      {
        "payloadSize": 24144,
        "virtualPath": "System.IO.IsolatedStorage.wasm",
        "name": "System.IO.IsolatedStorage.wasm",
        "hash": "sha256-zL6f2y0Tk/Pxu5LeX7geW9dXm8LYx9+ED0v3jx6zYl4="
      },
      {
        "payloadSize": 38480,
        "virtualPath": "System.IO.MemoryMappedFiles.wasm",
        "name": "System.IO.MemoryMappedFiles.wasm",
        "hash": "sha256-DUkREVrEAyiBA8grvjQmowobqIwj80AKR3sTwrKGpZ4="
      },
      {
        "payloadSize": 73296,
        "virtualPath": "System.IO.Pipelines.wasm",
        "name": "System.IO.Pipelines.wasm",
        "hash": "sha256-0B7asSRhpik4vrRfFfWtV4+5Jx/4qe32CRQS4RTX12A="
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.IO.Pipes.AccessControl.wasm",
        "name": "System.IO.Pipes.AccessControl.wasm",
        "hash": "sha256-OLCrhS/zxyZiIS41+WQvFhjeWPZVw9a+1QweE3VGuLs="
      },
      {
        "payloadSize": 32336,
        "virtualPath": "System.IO.Pipes.wasm",
        "name": "System.IO.Pipes.wasm",
        "hash": "sha256-jiy2oFD1zWhSmSInr3Ni4vvlfOGX45VgeU+iiBLcSSc="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.IO.UnmanagedMemoryStream.wasm",
        "name": "System.IO.UnmanagedMemoryStream.wasm",
        "hash": "sha256-Yl7AgriGmHQ3EIcM84h/9rhQY9rbyauc/zCONX8vgI0="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.IO.wasm",
        "name": "System.IO.wasm",
        "hash": "sha256-JQEvjPOUWXdMqZxQ/n/4GkOqIGgkAe9ABwl8m0VhJ8Y="
      },
      {
        "payloadSize": 503888,
        "virtualPath": "System.Linq.AsyncEnumerable.wasm",
        "name": "System.Linq.AsyncEnumerable.wasm",
        "hash": "sha256-HuoKNTJJ+yEittYMxD5seG9xDOwuoiX9U4gXEUu4w6U="
      },
      {
        "payloadSize": 565328,
        "virtualPath": "System.Linq.Expressions.wasm",
        "name": "System.Linq.Expressions.wasm",
        "hash": "sha256-VrubXsnHe2+Km4ekTTekTk40Xpc0fa+RKxLGNw6Roi4="
      },
      {
        "payloadSize": 214608,
        "virtualPath": "System.Linq.Parallel.wasm",
        "name": "System.Linq.Parallel.wasm",
        "hash": "sha256-JK51pB+YEjjIgDI1w8rRWWO3VDdYp081P312JoAFFRk="
      },
      {
        "payloadSize": 71248,
        "virtualPath": "System.Linq.Queryable.wasm",
        "name": "System.Linq.Queryable.wasm",
        "hash": "sha256-/B6sXvxYp0i8ypwIXw8ZCbgJSUUXOMcOBoA+EV/Hvbg="
      },
      {
        "payloadSize": 202832,
        "virtualPath": "System.Linq.wasm",
        "name": "System.Linq.wasm",
        "hash": "sha256-sz4wggUh1zaogavOi/0GVvLj80CA3c+8XT2v6Vqygak="
      },
      {
        "payloadSize": 49232,
        "virtualPath": "System.Memory.wasm",
        "name": "System.Memory.wasm",
        "hash": "sha256-k6cauYdX66m7XIek/abItfd1B9d3Yy0O7hd88/E21i0="
      },
      {
        "payloadSize": 45648,
        "virtualPath": "System.Net.Http.Json.wasm",
        "name": "System.Net.Http.Json.wasm",
        "hash": "sha256-UEUeDwEbiXiOGHbS0ybe9/GrJF7kihRlll4LndrDLzg="
      },
      {
        "payloadSize": 293456,
        "virtualPath": "System.Net.Http.wasm",
        "name": "System.Net.Http.wasm",
        "hash": "sha256-WBzq8PgjOnIpe5rdvYNyo6iJDqIbSyvF35QhPGCD18E="
      },
      {
        "payloadSize": 45648,
        "virtualPath": "System.Net.HttpListener.wasm",
        "name": "System.Net.HttpListener.wasm",
        "hash": "sha256-4VTuekktXsooPooCm0s93MTNqfVHVKoURzGNDMj17Os="
      },
      {
        "payloadSize": 126032,
        "virtualPath": "System.Net.Mail.wasm",
        "name": "System.Net.Mail.wasm",
        "hash": "sha256-ZmQhJLXcwe9h4UGN46hRXaM/3V/M2vvye0rUFtEQUHQ="
      },
      {
        "payloadSize": 21072,
        "virtualPath": "System.Net.NameResolution.wasm",
        "name": "System.Net.NameResolution.wasm",
        "hash": "sha256-cr5qWsOv3RCFdKwUfnA/aG0PiylO1wsXE7i0lwO0C7s="
      },
      {
        "payloadSize": 31824,
        "virtualPath": "System.Net.NetworkInformation.wasm",
        "name": "System.Net.NetworkInformation.wasm",
        "hash": "sha256-rx3Qank9GaI+9LmiUIUMKDZfp7lufZyP3HXPfQSrIj8="
      },
      {
        "payloadSize": 17488,
        "virtualPath": "System.Net.Ping.wasm",
        "name": "System.Net.Ping.wasm",
        "hash": "sha256-F+9srYn1LpjTjgZbycSpO7T9v9NtnwqPDD/cKDUXsYI="
      },
      {
        "payloadSize": 97872,
        "virtualPath": "System.Net.Primitives.wasm",
        "name": "System.Net.Primitives.wasm",
        "hash": "sha256-CKx2T86jV5a0ruum8c9GGBDfIYiP1tKVh4KlQFs6bjc="
      },
      {
        "payloadSize": 28752,
        "virtualPath": "System.Net.Quic.wasm",
        "name": "System.Net.Quic.wasm",
        "hash": "sha256-9jOmC06PsGBdGICIN0JZJySqW197+Qy3+ZJZKtxu3Js="
      },
      {
        "payloadSize": 55376,
        "virtualPath": "System.Net.Requests.wasm",
        "name": "System.Net.Requests.wasm",
        "hash": "sha256-U9ZXJ9Tp+VVWUiSNqwxqQoSqDmUYb/eXmesHiapp5Fo="
      },
      {
        "payloadSize": 113744,
        "virtualPath": "System.Net.Security.wasm",
        "name": "System.Net.Security.wasm",
        "hash": "sha256-crH+2/wc9FDrYszRbo/bf8SU8M5xYOImg2H6t6XEIjw="
      },
      {
        "payloadSize": 31312,
        "virtualPath": "System.Net.ServerSentEvents.wasm",
        "name": "System.Net.ServerSentEvents.wasm",
        "hash": "sha256-ZcPKqsFSlVVjLrKuKHHZacSHWPJ5rmDSexNJJj5JNRE="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Net.ServicePoint.wasm",
        "name": "System.Net.ServicePoint.wasm",
        "hash": "sha256-81vrJqWQiDCi2wWEpf5BWm/2BoQsBEDDOQUdLfxDt+I="
      },
      {
        "payloadSize": 64080,
        "virtualPath": "System.Net.Sockets.wasm",
        "name": "System.Net.Sockets.wasm",
        "hash": "sha256-YmEYJs8/g5z9pom3lBxR5BKyINq61nE8Fxl7PPRju+0="
      },
      {
        "payloadSize": 46672,
        "virtualPath": "System.Net.WebClient.wasm",
        "name": "System.Net.WebClient.wasm",
        "hash": "sha256-zX2tKFWRjLOfBLkerLAau1m1xJ8iZcfnCIckK/4m9ag="
      },
      {
        "payloadSize": 22608,
        "virtualPath": "System.Net.WebHeaderCollection.wasm",
        "name": "System.Net.WebHeaderCollection.wasm",
        "hash": "sha256-VvyYHp8Q3ssPLm1bmrz+YVbd8/8kvIGQZ2Mg1TEiG+w="
      },
      {
        "payloadSize": 11856,
        "virtualPath": "System.Net.WebProxy.wasm",
        "name": "System.Net.WebProxy.wasm",
        "hash": "sha256-M63oBrvsCvli8ivOOT/IScK9krO19KgC9StBzOw6s2o="
      },
      {
        "payloadSize": 41552,
        "virtualPath": "System.Net.WebSockets.Client.wasm",
        "name": "System.Net.WebSockets.Client.wasm",
        "hash": "sha256-DPwGfheu7KtqrLkHC1ylDF2tMPeRKSmjHPAw4kFivzQ="
      },
      {
        "payloadSize": 100432,
        "virtualPath": "System.Net.WebSockets.wasm",
        "name": "System.Net.WebSockets.wasm",
        "hash": "sha256-DLXzFSPd/O773PN/iWurS/mK5naZOp/k9fginMzCt+s="
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Net.wasm",
        "name": "System.Net.wasm",
        "hash": "sha256-MhAWqdkkAiAlIHe4KwOtujaC1F3k7YT0jkYyQ6gU/BE="
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Numerics.Vectors.wasm",
        "name": "System.Numerics.Vectors.wasm",
        "hash": "sha256-Jbc4GP+6QgqFhJuwV8uUZDr8fRplg6FnDQThDhirPQk="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Numerics.wasm",
        "name": "System.Numerics.wasm",
        "hash": "sha256-PF0ay2URV+SpCOv5heEZqGFpTIMC4oP+ZZ3gMDQaPqw="
      },
      {
        "payloadSize": 30800,
        "virtualPath": "System.ObjectModel.wasm",
        "name": "System.ObjectModel.wasm",
        "hash": "sha256-VYfXHurqhN3H6YBASulimU9FyHHi3oB8I81EdFIFF5w="
      },
      {
        "payloadSize": 848976,
        "virtualPath": "System.Private.DataContractSerialization.wasm",
        "name": "System.Private.DataContractSerialization.wasm",
        "hash": "sha256-TNXDfN9xkGfnlWYorT4wvzwVFT45Fold9aTRK7Zvqkc="
      },
      {
        "payloadSize": 92240,
        "virtualPath": "System.Private.Uri.wasm",
        "name": "System.Private.Uri.wasm",
        "hash": "sha256-O0mg+ucaWvXvrba8P5De6vKriGxlRzlqIs7E6DsVKxY="
      },
      {
        "payloadSize": 144464,
        "virtualPath": "System.Private.Xml.Linq.wasm",
        "name": "System.Private.Xml.Linq.wasm",
        "hash": "sha256-OCaihxbUNRFSWfv9Jy+LX6YQDKQZzpL+U04neJ6I/5w="
      },
      {
        "payloadSize": 3109968,
        "virtualPath": "System.Private.Xml.wasm",
        "name": "System.Private.Xml.wasm",
        "hash": "sha256-FBqxp5eZsSrh3BcZti6sUhjK4sNf8MFAnFV0jNPKpyA="
      },
      {
        "payloadSize": 27728,
        "virtualPath": "System.Reflection.DispatchProxy.wasm",
        "name": "System.Reflection.DispatchProxy.wasm",
        "hash": "sha256-JvJFHDbmSfSM0BX12cau5HUnger1b7zGtJBSrTKhQGs="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Emit.ILGeneration.wasm",
        "name": "System.Reflection.Emit.ILGeneration.wasm",
        "hash": "sha256-edHA1Dz3yeUZ9QowabDkyorZy1IxOn6eje0Z9i2HJB4="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Emit.Lightweight.wasm",
        "name": "System.Reflection.Emit.Lightweight.wasm",
        "hash": "sha256-yHFwFtvcr6ijke9AEjdS253FpFGf2LthTQQwI4wG5PM="
      },
      {
        "payloadSize": 123984,
        "virtualPath": "System.Reflection.Emit.wasm",
        "name": "System.Reflection.Emit.wasm",
        "hash": "sha256-c0WLh4BT29Z0krq9Xt4JBN1lx92dfc8s58aFdh1J98M="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Reflection.Extensions.wasm",
        "name": "System.Reflection.Extensions.wasm",
        "hash": "sha256-JaO8UgBnVEea6Y0ZWFFY/dMUDCvrfBjEi59G60vXj+M="
      },
      {
        "payloadSize": 493648,
        "virtualPath": "System.Reflection.Metadata.wasm",
        "name": "System.Reflection.Metadata.wasm",
        "hash": "sha256-ohrjE2wNnS9juG+35mR2iUNVQqpsyqG6/FUOX+MAEU4="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Reflection.Primitives.wasm",
        "name": "System.Reflection.Primitives.wasm",
        "hash": "sha256-9SzCQaIfydFPtuB3jI5o5W4YluZy9D6A69jJC0ICmB4="
      },
      {
        "payloadSize": 13904,
        "virtualPath": "System.Reflection.TypeExtensions.wasm",
        "name": "System.Reflection.TypeExtensions.wasm",
        "hash": "sha256-089rgin5L0hJM4aXdpK7ECpPxr0ugJ0EDJeg4nhiWsg="
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Reflection.wasm",
        "name": "System.Reflection.wasm",
        "hash": "sha256-hhdIgtdL9AulbvCUkwYtGpzc++ce+V/WWVRisQx14tc="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Resources.Reader.wasm",
        "name": "System.Resources.Reader.wasm",
        "hash": "sha256-EBeG1/12c3JE1jS4cMCRsLLOX0E0lJrvgMIbb2eEfN0="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Resources.ResourceManager.wasm",
        "name": "System.Resources.ResourceManager.wasm",
        "hash": "sha256-6M61/HW+4wK6BNLEonQau4j2e9JxPQKZOFzI944Eb/Y="
      },
      {
        "payloadSize": 16464,
        "virtualPath": "System.Resources.Writer.wasm",
        "name": "System.Resources.Writer.wasm",
        "hash": "sha256-rY7P6DIVejjDGm3uNGkj74iz90HKhRmJrQlgEYmZrXo="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.CompilerServices.Unsafe.wasm",
        "name": "System.Runtime.CompilerServices.Unsafe.wasm",
        "hash": "sha256-Ap9BLeqYqbpW4Zyh0LUtIZrp/9NTSmXMqp68k1YEMe0="
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Runtime.CompilerServices.VisualC.wasm",
        "name": "System.Runtime.CompilerServices.VisualC.wasm",
        "hash": "sha256-6ffW77F2Gn9lK8O9x7Zh/JuA3wU3ImpaX4febZ6Sivk="
      },
      {
        "payloadSize": 7248,
        "virtualPath": "System.Runtime.Extensions.wasm",
        "name": "System.Runtime.Extensions.wasm",
        "hash": "sha256-g3A4ELhyFel0Sj13w9xPExW9GTUnh8Xpf5TLSWFggGk="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Handles.wasm",
        "name": "System.Runtime.Handles.wasm",
        "hash": "sha256-McOX/WxvmG2QZrgxPetiMc+XRSPhZbxE+1Piof4h8zM="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Runtime.InteropServices.RuntimeInformation.wasm",
        "name": "System.Runtime.InteropServices.RuntimeInformation.wasm",
        "hash": "sha256-ZYD6M/ETwPAoVY2X29dmfaj7jK+71cO6QM/NvgKedRY="
      },
      {
        "payloadSize": 53840,
        "virtualPath": "System.Runtime.InteropServices.wasm",
        "name": "System.Runtime.InteropServices.wasm",
        "hash": "sha256-vqrsJ9Mskk06KGdZQlhYrvHY/UEk0WrFOVwsNNid61I="
      },
      {
        "payloadSize": 8272,
        "virtualPath": "System.Runtime.Intrinsics.wasm",
        "name": "System.Runtime.Intrinsics.wasm",
        "hash": "sha256-T2RhZ+yL3qZEGsrTB2+O5Gt8LwpNiQ3CrRj1gbprdcs="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Loader.wasm",
        "name": "System.Runtime.Loader.wasm",
        "hash": "sha256-9B3n2N2ukhYH3Hc7ZyGc0VITOqsD5cEBr7oD3GVU5iM="
      },
      {
        "payloadSize": 180304,
        "virtualPath": "System.Runtime.Numerics.wasm",
        "name": "System.Runtime.Numerics.wasm",
        "hash": "sha256-+V+qaWAYeqEx34I3ToqZp3rLWlL4LQnAu7wKXj3LFww="
      },
      {
        "payloadSize": 55376,
        "virtualPath": "System.Runtime.Serialization.Formatters.wasm",
        "name": "System.Runtime.Serialization.Formatters.wasm",
        "hash": "sha256-nGI2krKyRpSBN6ETJpKI8baQpwN8U78GjDt8mgqjJjw="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Runtime.Serialization.Json.wasm",
        "name": "System.Runtime.Serialization.Json.wasm",
        "hash": "sha256-UQ364oHQfVb16yqBdWwdOPQpDwI6rIp3XSWX6hMhbz4="
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.Runtime.Serialization.Primitives.wasm",
        "name": "System.Runtime.Serialization.Primitives.wasm",
        "hash": "sha256-D5rn66MdSREPgg3B28/d/gj7eR2JvgYHTow3mJOYQds="
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Runtime.Serialization.Xml.wasm",
        "name": "System.Runtime.Serialization.Xml.wasm",
        "hash": "sha256-46ucJPdA8RgAkFiwelu8crGMSlrrewfGsLuX6i58i1g="
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Runtime.Serialization.wasm",
        "name": "System.Runtime.Serialization.wasm",
        "hash": "sha256-RfbiIh/uxHBFoUTQjTFCJdg9jBiVl6orpDCeJLcAPz8="
      },
      {
        "payloadSize": 35408,
        "virtualPath": "System.Runtime.wasm",
        "name": "System.Runtime.wasm",
        "hash": "sha256-FTeTJ6JpT3jgwwZugukQtlbiBKiQYnSGFecEVgUpJgY="
      },
      {
        "payloadSize": 47184,
        "virtualPath": "System.Security.AccessControl.wasm",
        "name": "System.Security.AccessControl.wasm",
        "hash": "sha256-UdGIkAtRnwXKbCKrJ42WdQC48cMY+6c9/9AzftOEs4I="
      },
      {
        "payloadSize": 44112,
        "virtualPath": "System.Security.Claims.wasm",
        "name": "System.Security.Claims.wasm",
        "hash": "sha256-GAbAVK/cjIv5EBnavCR4wV5MQKL0ZAtva8XcQEiZUI0="
      },
      {
        "payloadSize": 6736,
        "virtualPath": "System.Security.Cryptography.Algorithms.wasm",
        "name": "System.Security.Cryptography.Algorithms.wasm",
        "hash": "sha256-Z/6ke7eCglQfYDkeJEhRY+Mn3ZoTdW1DpQvk8TB2O84="
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Security.Cryptography.Cng.wasm",
        "name": "System.Security.Cryptography.Cng.wasm",
        "hash": "sha256-eRq+X0/yCbU127ZktpKBIPg9jE5M5H6GxBKtdV9P8+U="
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Security.Cryptography.Csp.wasm",
        "name": "System.Security.Cryptography.Csp.wasm",
        "hash": "sha256-rliNr7O12WrHdeHbXDSwSZ43HbYHAopjlzfZOT1o29U="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.Encoding.wasm",
        "name": "System.Security.Cryptography.Encoding.wasm",
        "hash": "sha256-vsqgwLyD9qjibH7eyCgM7HX9wvQo//oYD79daXzCw0w="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.OpenSsl.wasm",
        "name": "System.Security.Cryptography.OpenSsl.wasm",
        "hash": "sha256-fAXPZxIC2XcOYwhUNl1uDFHnz24LRgLnhxHyeqNy5ws="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.Cryptography.Primitives.wasm",
        "name": "System.Security.Cryptography.Primitives.wasm",
        "hash": "sha256-f7mysHpIy4CTYGbBlFaxpc+rPfgWV9r1SgrCXmpODp0="
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Security.Cryptography.X509Certificates.wasm",
        "name": "System.Security.Cryptography.X509Certificates.wasm",
        "hash": "sha256-wg9s2qI+eEZEwFhWpQcMnfELIRnrtTj0u6VCits977Y="
      },
      {
        "payloadSize": 714320,
        "virtualPath": "System.Security.Cryptography.wasm",
        "name": "System.Security.Cryptography.wasm",
        "hash": "sha256-AgxEf2wewzz/f/50Tefp2XzOnCdldYT/LKS+y5tnefc="
      },
      {
        "payloadSize": 27216,
        "virtualPath": "System.Security.Principal.Windows.wasm",
        "name": "System.Security.Principal.Windows.wasm",
        "hash": "sha256-UDCLUE4f5/r0rJ7Dn0eDnGmtBWntpXcpcf4jLnQUHLA="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Security.Principal.wasm",
        "name": "System.Security.Principal.wasm",
        "hash": "sha256-hXLe78DMmGmNqGYSPPIA6UTFG/wWxfKDrCBoPgwzOXw="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Security.SecureString.wasm",
        "name": "System.Security.SecureString.wasm",
        "hash": "sha256-sTGRAvJ2qVHzBI+3EGIGfdFf/YeBavoqlZEfh6bjOrQ="
      },
      {
        "payloadSize": 7760,
        "virtualPath": "System.Security.wasm",
        "name": "System.Security.wasm",
        "hash": "sha256-xDFVtJbJu7IkaO/fTyNk9+fxDuiAU63JeBwPtAdG4LQ="
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.ServiceModel.Web.wasm",
        "name": "System.ServiceModel.Web.wasm",
        "hash": "sha256-p09u3jjoeQpiVUSFLegnxXrljK0JgG+g7KfwjdMGwSY="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.ServiceProcess.wasm",
        "name": "System.ServiceProcess.wasm",
        "hash": "sha256-Y42CHp5NLIprnTWdnKJlllY/JCDzLwDiJ5PyS0oDL1c="
      },
      {
        "payloadSize": 731728,
        "virtualPath": "System.Text.Encoding.CodePages.wasm",
        "name": "System.Text.Encoding.CodePages.wasm",
        "hash": "sha256-o3z5e4RqCMXqGpmETXGSj8xRJfuJJVEBdSoqh8aDmSs="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Text.Encoding.Extensions.wasm",
        "name": "System.Text.Encoding.Extensions.wasm",
        "hash": "sha256-o+ncic9aFNpEPPsEBXz9O2i8/fomjK7CpQpYdP+Q/98="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Text.Encoding.wasm",
        "name": "System.Text.Encoding.wasm",
        "hash": "sha256-0q0g9jF4WfVgzeUHNQwOW/V2g8/3p3jDPuIbcLGJvRo="
      },
      {
        "payloadSize": 55888,
        "virtualPath": "System.Text.Encodings.Web.wasm",
        "name": "System.Text.Encodings.Web.wasm",
        "hash": "sha256-kp9NIXd+D16rRRH61ztHbawVFRnkzp3URMYdfAMt0oI="
      },
      {
        "payloadSize": 726096,
        "virtualPath": "System.Text.Json.wasm",
        "name": "System.Text.Json.wasm",
        "hash": "sha256-YeeQMlg/dgUAQyNnsLoQ4vned9yIRXfCG9H92PndR00="
      },
      {
        "payloadSize": 383568,
        "virtualPath": "System.Text.RegularExpressions.wasm",
        "name": "System.Text.RegularExpressions.wasm",
        "hash": "sha256-teJ7Y1SN1DaV4NHhYiA0fWe/kpexl8CEjancTbejrPw="
      },
      {
        "payloadSize": 22608,
        "virtualPath": "System.Threading.AccessControl.wasm",
        "name": "System.Threading.AccessControl.wasm",
        "hash": "sha256-61CSEHptGC/QKQMRAFXzZg7dee41ZNlETHrz4vgQmas="
      },
      {
        "payloadSize": 55888,
        "virtualPath": "System.Threading.Channels.wasm",
        "name": "System.Threading.Channels.wasm",
        "hash": "sha256-VwSPojIABvPr2/UCmCF/hW6sxUj6nXAbngg6MLBsWs4="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Overlapped.wasm",
        "name": "System.Threading.Overlapped.wasm",
        "hash": "sha256-4E/oiYmuFxEMVhGnjs+smjZGeCzAbVvl6fNnmdQDms0="
      },
      {
        "payloadSize": 175696,
        "virtualPath": "System.Threading.Tasks.Dataflow.wasm",
        "name": "System.Threading.Tasks.Dataflow.wasm",
        "hash": "sha256-ybZo6W0zGuPHm+fxUpxVMdoxgax/hdFotncYWTTmC70="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Tasks.Extensions.wasm",
        "name": "System.Threading.Tasks.Extensions.wasm",
        "hash": "sha256-GRGTmMUl60Lt6JlTqpIlX1TSV7bmSR3DAXaN2bj4Ou8="
      },
      {
        "payloadSize": 51280,
        "virtualPath": "System.Threading.Tasks.Parallel.wasm",
        "name": "System.Threading.Tasks.Parallel.wasm",
        "hash": "sha256-YFOJhd87Q7dJcOUWFzY8yHyiBH2eq2LJJE8IwsBdZV0="
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Threading.Tasks.wasm",
        "name": "System.Threading.Tasks.wasm",
        "hash": "sha256-qSbbDTfEY7ntu6+sJQEWZSbbiqPI3sLq2dks2ar34pk="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.Thread.wasm",
        "name": "System.Threading.Thread.wasm",
        "hash": "sha256-Tlu4iGukx+zrVF0PXPYpvK2ORq9zSVRV37eqanZ3jjE="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Threading.ThreadPool.wasm",
        "name": "System.Threading.ThreadPool.wasm",
        "hash": "sha256-R3zD+q2ND51siSNfqRr0IjEAov//ZebgECfn3Y/ZsC4="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Threading.Timer.wasm",
        "name": "System.Threading.Timer.wasm",
        "hash": "sha256-iHYAbimfVbJKJywQDW9YbcXbKYICZkdjAmQ6u+gtr5g="
      },
      {
        "payloadSize": 34384,
        "virtualPath": "System.Threading.wasm",
        "name": "System.Threading.wasm",
        "hash": "sha256-YtrF7VnJUyybpUmDt4JSdkQ4LpGStYtg/kpbGt/3sbw="
      },
      {
        "payloadSize": 164432,
        "virtualPath": "System.Transactions.Local.wasm",
        "name": "System.Transactions.Local.wasm",
        "hash": "sha256-LHcZ52tSm/pROQ985QQNx6vmcO0hDltLOippj0rjmwA="
      },
      {
        "payloadSize": 6224,
        "virtualPath": "System.Transactions.wasm",
        "name": "System.Transactions.wasm",
        "hash": "sha256-5xPNfCnW1SZl9xXjFXmrrNdwBqE92wzSmbhojZ7FJVA="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.ValueTuple.wasm",
        "name": "System.ValueTuple.wasm",
        "hash": "sha256-Jo+n6/SjUbD2/rQvDA1nsb1wxJtE5slHtxYncSqQL1A="
      },
      {
        "payloadSize": 19536,
        "virtualPath": "System.Web.HttpUtility.wasm",
        "name": "System.Web.HttpUtility.wasm",
        "hash": "sha256-LC7QOyT4WcMt+0125I/aK5k7Wa/rKVqdaEEQhMVnKjc="
      },
      {
        "payloadSize": 4688,
        "virtualPath": "System.Web.wasm",
        "name": "System.Web.wasm",
        "hash": "sha256-fF1oy0GHf7dB3yYWSN7cpZOV5bQDkm6AOAP88s45Jbw="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Windows.wasm",
        "name": "System.Windows.wasm",
        "hash": "sha256-/9QJcNO5W3H0GlfiRMPEeP/kuCQD6APrX58v9Xqe7TQ="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.Linq.wasm",
        "name": "System.Xml.Linq.wasm",
        "hash": "sha256-wjO3yIAgB6qszUl3dCHO1uLsH7CpJjqLvrXayAH+ArM="
      },
      {
        "payloadSize": 11344,
        "virtualPath": "System.Xml.ReaderWriter.wasm",
        "name": "System.Xml.ReaderWriter.wasm",
        "hash": "sha256-sQrf4S+dN+J5VrvZ+zY8dzWYNB/skPSJjiLEyFjxAwI="
      },
      {
        "payloadSize": 5712,
        "virtualPath": "System.Xml.Serialization.wasm",
        "name": "System.Xml.Serialization.wasm",
        "hash": "sha256-uWchppQkxf7ufJwS7anM5jupv7kzOLM/IKPZ1VIYnmU="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XDocument.wasm",
        "name": "System.Xml.XDocument.wasm",
        "hash": "sha256-J5AiH5QGxsoy6VWbFjnpQLzIipl83ZgwBnWKdkR4/BY="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XPath.XDocument.wasm",
        "name": "System.Xml.XPath.XDocument.wasm",
        "hash": "sha256-c7UazCAffmPlW9CNcGrVG+nHGnyKIEWK+fdo/KE5ESk="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XPath.wasm",
        "name": "System.Xml.XPath.wasm",
        "hash": "sha256-2Tie3WDSfMnVs6Gae7p8bjW4sz1CXIR3r/IxY2xU+bQ="
      },
      {
        "payloadSize": 5200,
        "virtualPath": "System.Xml.XmlDocument.wasm",
        "name": "System.Xml.XmlDocument.wasm",
        "hash": "sha256-IOYhl5DxuGnCh8PbZWM5G4cAt+9O9EuYTYCUC3dSfZQ="
      },
      {
        "payloadSize": 7248,
        "virtualPath": "System.Xml.XmlSerializer.wasm",
        "name": "System.Xml.XmlSerializer.wasm",
        "hash": "sha256-JbHXU4oICzdeLaeHGz/7miSsNuuMcdbasBe/PhVylco="
      },
      {
        "payloadSize": 12880,
        "virtualPath": "System.Xml.wasm",
        "name": "System.Xml.wasm",
        "hash": "sha256-Qxbt3zVJFkxl6np9g4fSQL8ySMF2r11rG3EW/OPEAyw="
      },
      {
        "payloadSize": 39504,
        "virtualPath": "System.wasm",
        "name": "System.wasm",
        "hash": "sha256-6Sf9JikQX7X5sJ9LDidOgnjFOnP5ZTeH6WvZZomJpYg="
      },
      {
        "payloadSize": 5712,
        "virtualPath": "WindowsBase.wasm",
        "name": "WindowsBase.wasm",
        "hash": "sha256-i6Seushw58YNvHcbvnnxZbrwiSo/z6LkQod95uIJSaI="
      },
      {
        "payloadSize": 49232,
        "virtualPath": "mscorlib.wasm",
        "name": "mscorlib.wasm",
        "hash": "sha256-oaWsn83kD2RPiJ2Gyax4j80eDMS1rB9TO5mP9Ngxu8E="
      },
      {
        "payloadSize": 90704,
        "virtualPath": "netstandard.wasm",
        "name": "netstandard.wasm",
        "hash": "sha256-lFYdE0Hvy9n5U9lLXt3r8Bh/9qGltfekIvYwSFowHgg="
      },
      {
        "payloadSize": 693328,
        "virtualPath": "Platform.Maui.Skia.wasm",
        "name": "Platform.Maui.Skia.wasm",
        "hash": "sha256-r9+KmEtwXYteVOanpOdotok5HjqgYcbVimHLUd3T3iE="
      },
      {
        "payloadSize": 46672,
        "virtualPath": "Platform.Maui.Skia.Maps.wasm",
        "name": "Platform.Maui.Skia.Maps.wasm",
        "hash": "sha256-OgLRkJYj87820NQnZYajYabcItwh9MHJUEYNiYcoRZA="
      },
      {
        "payloadSize": 12368,
        "virtualPath": "Platform.Maui.Skia.SkiaSharp.wasm",
        "name": "Platform.Maui.Skia.SkiaSharp.wasm",
        "hash": "sha256-1gLCq4jxbk4i7VgGLfIfBrXRjrZIXTsqwWiq65sFYMI="
      },
      {
        "payloadSize": 151120,
        "virtualPath": "Platform.Maui.Skia.Web.wasm",
        "name": "Platform.Maui.Skia.Web.wasm",
        "hash": "sha256-rOTQk7o+qSLwtg13e1uoF/PkAAPMyb2V3VsY/OURIys="
      },
      {
        "payloadSize": 136784,
        "virtualPath": "Platform.Maui.Skia.Web.Essentials.wasm",
        "name": "Platform.Maui.Skia.Web.Essentials.wasm",
        "hash": "sha256-Yltbsk7I+lxcJJh8Ztn6IlTYZA7tjywZh4+IJri9A38="
      },
      {
        "payloadSize": 48208,
        "virtualPath": "Runner.Core.wasm",
        "name": "Runner.Core.wasm",
        "hash": "sha256-uCRYBvkueWpIYBpPx+95dyzlQ+5CgjUxK6sUKA8gOyo="
      },
      {
        "payloadSize": 32848,
        "virtualPath": "Shiny.Maui.Controls.Camera.Skia.wasm",
        "name": "Shiny.Maui.Controls.Camera.Skia.wasm",
        "hash": "sha256-ahUXdMAowUOJzVMqItsKS90neIkrYcSbUGegXgvIT+o="
      },
      {
        "payloadSize": 29776,
        "virtualPath": "Shiny.Maui.Controls.MediaElement.Skia.wasm",
        "name": "Shiny.Maui.Controls.MediaElement.Skia.wasm",
        "hash": "sha256-WvfCC9u3+OzUlibS1t3iiDjmupdAR/eCjIdEgJGiKC8="
      },
      {
        "payloadSize": 11344,
        "virtualPath": "Shiny.Maui.Controls.Skia.wasm",
        "name": "Shiny.Maui.Controls.Skia.wasm",
        "hash": "sha256-iZz2h9kaq+1UBOyIqan0aeQkKE77fnem3uVGh45El2E="
      },
      {
        "payloadSize": 48208,
        "virtualPath": "Shiny.Maui.Controls.Skia.Handlers.wasm",
        "name": "Shiny.Maui.Controls.Skia.Handlers.wasm",
        "hash": "sha256-fGcoxQ2aHJp80D2oJV9XInU6qTJPpyhwCHDASefmRSM="
      },
      {
        "payloadSize": 38992,
        "virtualPath": "Shiny.Maui.Controls.Skia.Web.wasm",
        "name": "Shiny.Maui.Controls.Skia.Web.wasm",
        "hash": "sha256-GWOlQTGt4ae7UMUd85ffU2CVKSwzylRBPdzdEVTfV6A="
      },
      {
        "payloadSize": 18512,
        "virtualPath": "Runner.Skia.wasm",
        "name": "Runner.Skia.wasm",
        "hash": "sha256-FnAuCeFr5MjNge96bAIARVcR+Tr0zVNz2wrsVtwP9eA="
      }
    ],
    "satelliteResources": {
      "ar": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-7Yghn6wkAcr0G23Jv/dYxMIkSewo9fKS9cq+ito9VC0="
        }
      ],
      "ca": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-+Vn4HVpKEwhfTzO7OCfI6qJT1M2iVOx3uE0cIF0BoBs="
        }
      ],
      "cs": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-wTQQixA1psMjJW8wI6z9n3DnQA4VgP1csuQiMcVT5sw="
        }
      ],
      "da": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-36zFzSRpOSQjz1T7CyhYIfvoAL4aVwk5jGklwo7Eh/U="
        }
      ],
      "de": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-LWtEj8rPeb1p5enyTFwpS1FDw2hbx8ujXLSzgGSYX9k="
        }
      ],
      "el": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-sZp1hdRHxRbk3Yc3pEQ/HvFBN6TdmvTYNxaDGvk/mL4="
        }
      ],
      "es": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-GUjXl58dCHx10XNldPC8NbhdO7Javz8CQKst+SB4wa8="
        }
      ],
      "fi": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-LcigGxXPMAd0TSLqdkqbrAzd2KlJBtsEEAI/M4Akf54="
        }
      ],
      "fr": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-WcZrVny2B/Sr/JPa2DnAD+mVuYRhXICLrVsQHIx79Bo="
        }
      ],
      "he": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-7Y5JGhFJA/f1wR1mY7zF4HvFABMK+ddAh3Wft200HKo="
        }
      ],
      "hi": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-eeOLk9eNuw/lUP0AGjF0GiD8J806bB0rSuTDWdF5dVA="
        }
      ],
      "hr": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-dVyrw5tzsLe/Nfw8LGz7+ELaJVnz2AtUZp1eiUOsU5A="
        }
      ],
      "hu": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-aPmto05C4/UA44/B4RrQSAX57jhjiNdu6BP3FzawUbI="
        }
      ],
      "id": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-YIVsfIuoba9/MNiu3T9kzNnKHBKhiHPqi6cH36TX4Co="
        }
      ],
      "it": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-Z9Fw5f0FLAMQPwXVXvswSw4ZzdWSmMw3Ql2yT5HUe6c="
        }
      ],
      "ja": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-/tiIhazKtWOulS1754sUtAk70iBufbQizDw9ugg2T14="
        }
      ],
      "ko": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-JbUlEh+C1ZBxj9MENQhemOzVvXs0v0LVZw1nPKrR0II="
        }
      ],
      "ms": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-Fvk3tzUWkP1VfCIN/e6Zfl/5RIvs1GH/FFaWHQ1mNgw="
        }
      ],
      "nb": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-St1wU9p+zr0IlqGZcwNqxnyoEocd4LDkp7EyzFzUflI="
        }
      ],
      "nl": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-mwBCkvxCr32QStdY36oU3S9h4vC6KRwckm+xH51ACl8="
        }
      ],
      "pl": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-6sCJLTQDAB26HQq05To8XqWeE9orcUIieMxDLGWXGu4="
        }
      ],
      "pt-BR": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-C2MKGQCzCwsKO/M4qc7E+JAiYDcqq5Uh5YYQRFlCEJw="
        }
      ],
      "pt": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-kH5PF/CncNCSVtmQIft7Js/E9oFeSkvxBkAifKg0NGs="
        }
      ],
      "ro": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-/RQrCblan2jSCZH/AGb2GGHfB1l2eCGsfyVMr0sKQlY="
        }
      ],
      "ru": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-KQK25ZdLMEiqeu3E516OkBekkw/QvPLDLQJVJjFglEY="
        }
      ],
      "sk": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-+/jEvlaNaQ5B8iy0e+LEJRggYvoqlpoQyfY4jIH3Mdg="
        }
      ],
      "sv": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-89QWZEySL56ls92ecBoyUycoM+xaabsXTVXKZuGZOOo="
        }
      ],
      "th": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-Rm1PU/tY5y9OhcDMz2RmH7DNScS8E0mF1s19ObrZUnQ="
        }
      ],
      "tr": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-6xPusMb4fRUGhqw5CncIEzbbPHxugaT5fpHQO3Y2K3E="
        }
      ],
      "uk": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-wGwTmTPJuHfrv4UzJdfDiaH2Gbfw9WnlCTY+eSXIu4s="
        }
      ],
      "vi": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-7EZnEp6UfFqZl4hS5u7DNJH50eBVvFxSrU3cMmNaijg="
        }
      ],
      "zh-HK": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-/c6PDFISvS6Yw6xEHOTt7Y37tBMplwaSskrNfpT3YBw="
        }
      ],
      "zh-Hans": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-aFc2qxl8ESVEX4uv3kr+c7zd9KilG2JGYa4i+SmA944="
        }
      ],
      "zh-Hant": [
        {
          "payloadSize": 4688,
          "virtualPath": "Microsoft.Maui.Controls.resources.wasm",
          "name": "Microsoft.Maui.Controls.resources.wasm",
          "hash": "sha256-dn8zRXWeCtGIBc0UaOBhVTVqnq5dkoatocltC+B/BF0="
        }
      ]
    },
    "libraryInitializers": [
      {
        "name": "_content/Platform.Maui.Skia.Web/Platform.Maui.Skia.Web.au487b5utu.lib.module.js"
      }
    ],
    "modulesAfterConfigLoaded": [
      {
        "name": "../_content/Platform.Maui.Skia.Web/Platform.Maui.Skia.Web.au487b5utu.lib.module.js"
      }
    ]
  },
  "debugLevel": 0,
  "globalizationMode": "sharded",
  "runtimeConfig": {
    "runtimeOptions": {
      "configProperties": {
        "Platform.Maui.Skia.ApplicationTitle": "MAUI Web Runner (Skia)",
        "Platform.Maui.Skia.ApplicationId": "dev.shiny.webrunner.skia",
        "Platform.Maui.Skia.ApplicationDisplayVersion": "0.1",
        "Platform.Maui.Skia.ApplicationVersion": 1,
        "Microsoft.Maui.RuntimeFeature.EnableMauiAspire": false,
        "System.Diagnostics.Debugger.IsSupported": false,
        "System.Diagnostics.Metrics.Meter.IsSupported": false,
        "System.Diagnostics.Tracing.EventSource.IsSupported": false,
        "System.Globalization.Invariant": false,
        "System.TimeZoneInfo.Invariant": false,
        "System.Linq.Enumerable.IsSizeOptimized": true,
        "System.Net.Http.EnableActivityPropagation": false,
        "System.Net.Http.WasmEnableStreamingResponse": true,
        "System.Net.SocketsHttpHandler.Http3Support": false,
        "System.Reflection.Metadata.MetadataUpdater.IsSupported": false,
        "System.Resources.UseSystemResourceKeys": false,
        "System.Runtime.Serialization.EnableUnsafeBinaryFormatterSerialization": false,
        "System.Text.Encoding.EnableUnsafeUTF7Encoding": false,
        "System.Text.Json.JsonSerializer.IsReflectionEnabledByDefault": true,
        "Microsoft.Maui.RuntimeFeature.IsIVisualAssemblyScanningEnabled": false,
        "Microsoft.Maui.RuntimeFeature.IsShellSearchResultsRendererDisplayMemberNameSupported": false,
        "Microsoft.Maui.RuntimeFeature.IsQueryPropertyAttributeSupported": false,
        "Microsoft.Maui.RuntimeFeature.IsImplicitCastOperatorsUsageViaReflectionSupported": false,
        "Microsoft.Maui.RuntimeFeature.AreBindingInterceptorsSupported": true,
        "Microsoft.Maui.RuntimeFeature.IsXamlCBindingWithSourceCompilationEnabled": true,
        "Microsoft.Maui.RuntimeFeature.IsCssEnabled": false,
        "Microsoft.Maui.RuntimeFeature.EnableDiagnostics": false,
        "Microsoft.Maui.RuntimeFeature.IsIncrementalHotReloadEnabled": false,
        "System.Diagnostics.StackTrace.IsLineNumberSupported": false,
        "System.Runtime.CompilerServices.RuntimeFeature.IsMultithreadingSupported": false
      }
    }
  }
}/*json-end*/);export{po as default,mo as dotnet,go as exit};
