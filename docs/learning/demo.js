'use strict';
const lessons={
'Code':['程式碼','查看專案的檔案、資料夾與版本。','查看內容不會變更檔案。'],
'Issues':['議題','記錄問題、需求或待辦事項。','建立議題之前確認內容與可見範圍。'],
'Pull requests':['合併請求（PR）','提議把一組變更納入另一個分支。其他人可以檢查、討論及審查。','提出合併請求不等於已經合併。'],
'Actions':['自動化工作流程','查看專案設定的自動化工作，例如測試、建置或部署。','工作成功不保證所有問題都已經排除。'],
'Settings':['設定','管理儲存庫的設定與權限。','修改設定可能影響其他協作者，先確認權限及後果。'],
'Branch':['分支','在同一個專案中保留另一條獨立工作路線。','main 通常是主要版本；先核對目前分支。'],
'Commit':['提交紀錄','把一組檔案的變更記錄成可追蹤的版本。','提交前確認檔案差異，不要包含機密。'],
'Checks':['檢查結果','顯示自動化測試及其他條件是否通過。','通過檢查不代表人工審查已完成。'],
'Merge':['合併','把指定分支的變更納入目標分支。','先確認目標分支、變更內容及審查結果；合併可能觸發部署。'],
'Review changes':['審查變更','檢視並回饋合併請求的修改內容。','先看完整差異，再決定是否核准或要求修改。'],
'Files changed':['已變更的檔案','查看這次提議修改了哪些檔案及其差異。','不要只看檔名，還要確認實際內容。']
};
const card=document.getElementById('card'),gh=document.querySelector('.gh');let target=null,hideTimer;
function hide(){clearTimeout(hideTimer);card.hidden=true;target=null}
function show(el){clearTimeout(hideTimer);target=el;const term=el.dataset.term,d=lessons[term];if(!d)return;document.getElementById('term-name').textContent=term;document.getElementById('term-cn').textContent=d[0];document.getElementById('term-meaning').textContent=d[1];document.getElementById('term-risk').textContent='操作前留意：'+d[2];card.hidden=false;const r=el.getBoundingClientRect(),g=gh.getBoundingClientRect();const w=card.offsetWidth,h=card.offsetHeight;card.style.left=Math.max(10,Math.min(r.left-g.left,g.width-w-10))+'px';let y=r.bottom-g.top+7;if(y+h>g.height-10)y=Math.max(10,r.top-g.top-h-7);card.style.top=y+'px'}
function delayedHide(){clearTimeout(hideTimer);hideTimer=setTimeout(hide,200)}
document.querySelectorAll('button[data-term]').forEach(el=>{el.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')show(el)});el.addEventListener('pointerleave',delayedHide);el.addEventListener('focus',()=>show(el));el.addEventListener('blur',delayedHide);el.addEventListener('click',()=>show(el))});
card.addEventListener('pointerenter',()=>clearTimeout(hideTimer));card.addEventListener('pointerleave',delayedHide);card.addEventListener('focusin',()=>clearTimeout(hideTimer));
document.getElementById('close').addEventListener('click',hide);document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});window.addEventListener('resize',()=>{if(target)show(target)});
