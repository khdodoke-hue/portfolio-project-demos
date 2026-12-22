'use strict';
const byId=id=>document.getElementById(id);const replaceText=(id,t)=>{byId(id).textContent=t};const create=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
