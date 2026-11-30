import{r as a,j as e}from"./index-Cdp7Mpym.js";import{u as V,at as Y,P as Z,B as w,e as Q,K as I,R as L,ae as ee,L as _,af as se,W as te,D as ae,N as W,ck as ne}from"./App-CK9wdBC6.js";import{u as ie}from"./useMnsDocuments-DfzCIGj4.js";import{S as O}from"./scroll-area-cazMf3dt.js";import{e as re,F as oe}from"./fileExtractor-BeqcCLXy.js";import{F as le,P as ce,a as de,A as R,T as me,c as pe}from"./index-BNWjDHgF.js";import{F as xe}from"./FileSaver.min-CHnxhObT.js";import"./index-P-pwXmS6.js";import"./xlsx-BGhuli8m.js";function he(j){const t=j.split(`
`),r=[];for(let o=0;o<t.length;o++){const m=t[o],n=m.trim(),b=n.startsWith("О рассмотрении")||n==="С уважением,",T=n.startsWith("В ___")||n.startsWith("Исх. №")||n.startsWith("от «")||n.match(/^\(должность\)/)||n.match(/^\(Ф\.И\.О\.\)/),C=n.startsWith("(должность)")||n.startsWith("(Ф.И.О.)")||n==="С уважением,",v=n==="";let p=R.JUSTIFIED;T?p=R.RIGHT:b?p=R.LEFT:C?p=R.LEFT:v&&(p=R.LEFT),r.push(new de({children:[new me({text:m,bold:b,size:24,font:"Times New Roman"})],alignment:p,spacing:{after:120,line:276},indent:{firstLine:v||T||b||C?0:pe(.5)}}))}return r}async function ue(j,t="response.docx"){const r=he(j),o=new le({sections:[{properties:{page:{margin:{top:1134,right:850,bottom:1134,left:1701}}},children:r}]}),m=await ce.toBlob(o);xe.saveAs(m,t)}async function ge(j,t="response.pdf"){const r=window.open("","_blank");if(!r)throw new Error("Не удалось открыть окно для печати. Разрешите всплывающие окна.");const o=`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>${t}</title>
      <style>
        @page {
          size: A4;
          margin: 2cm 1.5cm 2cm 3cm;
        }
        body {
          font-family: "Times New Roman", Times, serif;
          font-size: 12pt;
          line-height: 1.15;
          text-align: justify;
        }
        p {
          text-indent: 1.25cm;
          margin: 0 0 6pt 0;
        }
        .no-indent {
          text-indent: 0;
        }
        .right-align {
          text-align: right;
        }
        .signature {
          text-indent: 0;
          margin-top: 20pt;
        }
        @media print {
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
        }
      </style>
    </head>
    <body>
      <div style="white-space: pre-wrap; word-wrap: break-word;">
${j}
      </div>
    </body>
    </html>
  `;r.document.write(o),r.document.close(),r.onload=()=>{r.print()}}function ke(){const j=V(),{toast:t}=Y(),{generateResponse:r,saveDocument:o,isGenerating:m}=ie(),[n,b]=a.useState(),[T,C]=a.useState(),[v,p]=a.useState(""),[x,F]=a.useState([]),[u,D]=a.useState([]),[i,A]=a.useState(null),[P,M]=a.useState("unknown"),[k,q]=a.useState(""),B=a.useRef(null),U=a.useCallback(s=>{const l=Array.from(s.clipboardData.items);if(l.some(N=>N.kind==="file")){const N=[];l.forEach(g=>{if(g.kind==="file"){const h=g.getAsFile();h&&N.push(h)}}),N.length>0&&(s.preventDefault(),N.forEach(async g=>{const h=$(g);if(h==="other")return;const S={id:crypto.randomUUID(),file:g,type:h};if(h==="image"){const f=new FileReader;f.onload=E=>{var d;S.preview=(d=E.target)==null?void 0:d.result,F(c=>[...c,S])},f.readAsDataURL(g)}else F(f=>[...f,S])}))}},[]),$=s=>({"image/jpeg":"image","image/png":"image","image/webp":"image","application/pdf":"pdf","application/msword":"word","application/vnd.openxmlformats-officedocument.wordprocessingml.document":"word","application/vnd.ms-excel":"excel","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":"excel"})[s.type]||"other",H=a.useCallback(async()=>{const s=u.length===0,l=v;if(!l.trim()&&x.length===0){t({title:"Ошибка",description:"Введите текст запроса или загрузите файл",variant:"destructive"});return}let y=l.trim();if(s&&x.length>0){const{textContent:c}=await re(x);y=[y,c.trim()].filter(Boolean).join(`

`)}s&&q(y||l);const g={role:"user",content:l.trim()||(s&&x.length>0?`Загружены файлы: ${x.map(c=>c.file.name).join(", ")}`:l)},h=[...u,g];D(h),p("");const S=h.map(c=>({role:c.role,content:c.content})),f=x.find(c=>c.type==="image"),E=s?f==null?void 0:f.preview:T;s&&C(E);const d=await r({requestText:s&&y||void 0,imageBase64:E,conversationHistory:s?void 0:S,originalRequest:s?y:k,conversationId:n});if(d){b(d.conversationId);const c={role:"assistant",content:d.responseText};D([...h,c]),d.needsClarification||(A(d.responseText),M(d.requestType))}d||(D(u),p(l)),d&&x.length>0&&F([])},[v,x,u,r,t,k,n,T]),G=a.useCallback(async()=>{if(i)try{await navigator.clipboard.writeText(i),t({title:"Скопировано",description:"Текст ответа скопирован в буфер обмена"})}catch{t({title:"Ошибка",description:"Не удалось скопировать текст",variant:"destructive"})}},[i,t]),X=a.useCallback(async()=>{!i||!k||await o.mutateAsync({originalRequest:k,responseText:i,requestType:P})},[i,k,P,o]),J=a.useCallback(async()=>{if(i)try{await ue(i,`ответ_мнс_${new Date().toISOString().split("T")[0]}.docx`),t({title:"Экспорт завершён",description:"Файл DOCX сохранён"})}catch(s){t({title:"Ошибка экспорта",description:s instanceof Error?s.message:"Не удалось экспортировать",variant:"destructive"})}},[i,t]),K=a.useCallback(async()=>{if(i)try{await ge(i,`ответ_мнс_${new Date().toISOString().split("T")[0]}.pdf`)}catch(s){t({title:"Ошибка экспорта",description:s instanceof Error?s.message:"Не удалось экспортировать",variant:"destructive"})}},[i,t]),z=a.useCallback(()=>{p(""),F([]),D([]),b(void 0),C(void 0),A(null),M("unknown"),q("")},[]);return e.jsx(Z,{children:e.jsxs("div",{className:"max-w-4xl mx-auto space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx(w,{variant:"ghost",size:"icon",onClick:()=>j("/audits"),className:"shrink-0",children:e.jsx(Q,{className:"h-5 w-5"})}),e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("div",{className:"w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center",children:e.jsx(I,{className:"w-7 h-7 text-primary-foreground"})}),e.jsxs("div",{children:[e.jsx("h1",{className:"text-2xl font-bold text-foreground",children:"Ответ на запрос МНС по ст. 107 НК РБ"}),e.jsx("p",{className:"text-muted-foreground",children:"Подготовка ответа по ст. 107 НК РБ с учётом Указа № 227"})]})]})]}),i?e.jsxs(L,{className:"p-6",children:[e.jsxs("div",{className:"flex items-center justify-between mb-4 flex-wrap gap-2",children:[e.jsxs("h3",{className:"font-semibold text-foreground flex items-center gap-2",children:[e.jsx(I,{className:"h-5 w-5"}),"Готовый ответ"]}),e.jsxs("div",{className:"flex flex-wrap gap-2",children:[e.jsxs(w,{variant:"outline",size:"sm",onClick:G,className:"gap-2",children:[e.jsx(ae,{className:"h-4 w-4"}),"Скопировать"]}),e.jsxs(w,{variant:"outline",size:"sm",onClick:J,className:"gap-2",children:[e.jsx(W,{className:"h-4 w-4"}),"DOCX"]}),e.jsxs(w,{variant:"outline",size:"sm",onClick:K,className:"gap-2",children:[e.jsx(W,{className:"h-4 w-4"}),"PDF"]}),e.jsxs(w,{variant:"outline",size:"sm",onClick:X,disabled:o.isPending,className:"gap-2",children:[o.isPending?e.jsx(_,{className:"h-4 w-4 animate-spin"}):e.jsx(ne,{className:"h-4 w-4"}),"Сохранить"]})]})]}),e.jsx(O,{className:"h-[500px] rounded-lg border border-border p-6 bg-background",children:e.jsx("pre",{className:"whitespace-pre-wrap font-sans text-sm text-foreground leading-relaxed",children:i})}),e.jsx("div",{className:"mt-4 flex justify-end",children:e.jsx(w,{variant:"outline",onClick:z,children:"Создать новый ответ"})})]}):e.jsxs(L,{className:"p-6",children:[e.jsxs("h3",{className:"font-semibold text-foreground mb-4 flex items-center gap-2",children:[e.jsx(I,{className:"h-5 w-5"}),"Исходный запрос"]}),u.length>0&&e.jsx(O,{className:"h-64 mb-4 rounded-lg border border-border p-4",children:e.jsx("div",{className:"space-y-4",children:u.map((s,l)=>e.jsxs("div",{className:`p-3 rounded-lg ${s.role==="user"?"bg-primary/10 ml-8":"bg-muted mr-8"}`,children:[e.jsx("p",{className:"text-xs font-medium text-muted-foreground mb-1",children:s.role==="user"?"Вы":"AI-ассистент"}),e.jsx("p",{className:"text-sm text-foreground whitespace-pre-wrap",children:s.content})]},l))})}),e.jsxs("div",{className:"space-y-4",children:[u.length===0&&e.jsx(oe,{files:x,onFilesChange:F,disabled:m,maxFiles:5,maxSizeMB:10}),e.jsx(ee,{ref:B,placeholder:"Вставьте текст запроса МНС или опишите его содержание... (Ctrl+V для вставки скриншотов)",value:v,onChange:s=>p(s.target.value),onPaste:U,className:"min-h-[120px] resize-none",disabled:m}),e.jsxs("div",{className:"flex flex-wrap gap-3 justify-end",children:[u.length>0&&e.jsx(w,{variant:"outline",onClick:z,disabled:m,children:"Начать заново"}),e.jsx(w,{onClick:H,disabled:m||!v.trim()&&x.length===0,className:"gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90",children:m?e.jsxs(e.Fragment,{children:[e.jsx(_,{className:"h-4 w-4 animate-spin"}),"Анализ..."]}):u.length>0?e.jsxs(e.Fragment,{children:[e.jsx(se,{className:"h-4 w-4"}),"Отправить"]}):e.jsxs(e.Fragment,{children:[e.jsx(te,{className:"h-4 w-4"}),"Проанализировать gorbova AI"]})})]})]})]})]})})}export{ke as default};
