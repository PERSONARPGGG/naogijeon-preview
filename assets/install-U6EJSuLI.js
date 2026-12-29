import{G as e,P as t,S as d,U as f,Y as i,c,m,p,u,x as l,z as a}from"./index-Qm17c3e0.js";import{n,r}from"./download-DGilyu33.js";function s({onDone:t,track:d}={}){let i={...n(),...d&&{track:d}},m=(e,t,d)=>`<option value="${e}" ${e===d?`selected`:``}>${t}</option>`,p=(e,t)=>`<label class="check"><input type="checkbox" name="${e}" ${i[e]?`checked`:``}>${t}</label>`,u=l({label:`내 상황`,html:`<form class="sheet-body" novalidate>
    <h2 class="sheet-title">내 상황</h2>
    <p class="mt-1 text-[13px] text-sub">이 기기에만 저장돼요. 어디에도 보내지 않아요. 모르는 칸은 비워도 돼요.</p>
    <label class="field">내 경우<select class="input" name="track">${Object.entries(e).map(([e,t])=>m(e,t,i.track)).join(``)}</select></label>
    <label class="field">시설·위탁·쉼터에서 나온(나올) 날 (모르면 비워요)<input class="input" type="date" min="1990-01-01" max="2100-12-31" name="endDate" value="${i.endDate}"></label>
    <label class="field">생년월일<input class="input" type="date" min="1950-01-01" max="2100-12-31" name="birth" value="${i.birth}"></label>
    <label class="field">사는 지역<select class="input" name="region">${m(``,`선택 안 함`,i.region)}${a.map(e=>m(e,e,i.region)).join(``)}</select></label>
    <p class="field">해당하면 체크</p>
    ${p(`short`,`연속으로 지낸 기간이 2년이 안 돼요`)}
    ${p(`returned`,`가족(원가정)에게 돌아갔어요`)}
    <p class="note" data-role="error" role="alert" hidden></p>
    <div class="mt-3 flex gap-2">
      <button type="button" data-action="cancel" class="sheet-sub">${f.cancel}</button>
      <button type="submit" class="primary">저장</button>
    </div>
  </form>`}),s=u.querySelector(`form`);u.querySelector(`[data-action="cancel"]`).onclick=()=>u.close(),s.onsubmit=e=>{e.preventDefault();let d=new FormData(s),i=e=>{let t=u.querySelector(`[data-role="error"]`);t.textContent=e,t.hidden=!1};if([`endDate`,`birth`].some(e=>{let t=s.elements[e].validity;return t.badInput||t.rangeOverflow||t.rangeUnderflow}))return i(`날짜를 연·월·일까지 다시 확인해 주세요.`);if(d.get(`birth`)&&d.get(`birth`)>=c())return i(`생년월일을 다시 확인해 주세요.`);if(d.get(`birth`)&&d.get(`endDate`)&&d.get(`endDate`)<=d.get(`birth`))return i(`끝나는 날이 생년월일보다 앞이에요. 다시 확인해 주세요.`);if(!r({track:d.get(`track`),endDate:d.get(`endDate`),birth:d.get(`birth`),region:d.get(`region`),short:d.has(`short`),returned:d.has(`returned`)}))return i(f.saveFailed);u.addEventListener(`close`,()=>t==null?void 0:t(),{once:!0}),u.close()}}async function o(){if(await m())return;let e=l({label:`홈 화면에 추가`,html:`<div class="sheet-body">
      <div class="app-id"><img src="${i}icons/icon-192.png" alt="" width="48" height="48"><h2>홈 화면에 ${t} 추가</h2></div>
      <ol class="steps">${u[p()].map(e=>`<li>${d(e)}</li>`).join(``)}</ol>
      <button type="button" class="sheet-sub w-full">닫기</button>
    </div>`});e.querySelector(`.sheet-sub`).onclick=()=>e.close()}export{s as n,o as t};