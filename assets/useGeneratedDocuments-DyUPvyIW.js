import{Z as u,ad as m,ae as _,af as c,s as d,ay as i}from"./index-D1DWNqWE.js";const p={draft:"Черновик",generated:"Сгенерирован",sent:"Отправлен",error:"Ошибка"},y={invoice_act:"Счёт-акт",act:"Акт",contract:"Договор"};function g(e){return u({queryKey:["generated-documents",e],queryFn:async()=>{let a=d.from("generated_documents").select(`
          *,
          profile:profiles(id, full_name, email),
          order:orders_v2(
            id, order_number, final_price, status,
            product:products_v2(id, name),
            tariff:tariffs(id, name)
          ),
          template:document_templates(id, name, code)
        `).order("created_at",{ascending:!1}).limit(100);e!=null&&e.status&&(a=a.eq("status",e.status)),e!=null&&e.document_type&&(a=a.eq("document_type",e.document_type)),e!=null&&e.date_from&&(a=a.gte("document_date",e.date_from)),e!=null&&e.date_to&&(a=a.lte("document_date",e.date_to)),e!=null&&e.profile_id&&(a=a.eq("profile_id",e.profile_id)),e!=null&&e.order_id&&(a=a.eq("order_id",e.order_id)),e!=null&&e.search&&(a=a.or(`document_number.ilike.%${e.search}%,order_id.eq.${e.search}`));const{data:n,error:o}=await a;if(o)throw o;return n}})}function q(e){return u({queryKey:["order-documents",e],queryFn:async()=>{if(!e)return[];const{data:a,error:n}=await d.from("generated_documents").select(`
          *,
          template:document_templates(id, name, code)
        `).eq("order_id",e).order("created_at",{ascending:!1});if(n)throw n;return a},enabled:!!e})}function w(){const e=m();return _({mutationFn:async({documentId:a})=>{const{data:n,error:o}=await d.from("generated_documents").select("id, order_id, template_id").eq("id",a).maybeSingle();if(o)throw o;if(!n)throw new Error("Документ не найден");if(!n.order_id||!n.template_id)throw new Error("У документа нет order_id или template_id — перегенерация невозможна");const{data:t,error:r}=await d.functions.invoke("canonical-document-generate-strict",{body:{order_id:n.order_id,template_id:n.template_id,mode:"generate"}});if(r)throw new Error(await i(r,t));return t},onSuccess:()=>{e.invalidateQueries({queryKey:["generated-documents"]}),c.success("Документ перегенерирован")},onError:a=>{console.error("Resend error:",a),c.error((a==null?void 0:a.message)||"Ошибка перегенерации документа")}})}export{p as D,w as a,y as b,q as c,g as u};
