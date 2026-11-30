import{V as u,a9 as m,aa as _,ab as c,au as i}from"./App-DMLrJox7.js";import{s as t}from"./index-Rf5eildZ.js";const y={draft:"Черновик",generated:"Сгенерирован",sent:"Отправлен",error:"Ошибка"},g={invoice_act:"Счёт-акт",act:"Акт",contract:"Договор"};function q(e){return u({queryKey:["generated-documents",e],queryFn:async()=>{let a=t.from("generated_documents").select(`
          *,
          profile:profiles(id, full_name, email),
          order:orders_v2(
            id, order_number, final_price, status,
            product:products_v2(id, name),
            tariff:tariffs(id, name)
          ),
          template:document_templates(id, name, code)
        `).order("created_at",{ascending:!1}).limit(100);e!=null&&e.status&&(a=a.eq("status",e.status)),e!=null&&e.document_type&&(a=a.eq("document_type",e.document_type)),e!=null&&e.date_from&&(a=a.gte("document_date",e.date_from)),e!=null&&e.date_to&&(a=a.lte("document_date",e.date_to)),e!=null&&e.profile_id&&(a=a.eq("profile_id",e.profile_id)),e!=null&&e.order_id&&(a=a.eq("order_id",e.order_id)),e!=null&&e.search&&(a=a.or(`document_number.ilike.%${e.search}%,order_id.eq.${e.search}`));const{data:o,error:n}=await a;if(n)throw n;return o}})}function w(e){return u({queryKey:["order-documents",e],queryFn:async()=>{if(!e)return[];const{data:a,error:o}=await t.from("generated_documents").select(`
          *,
          template:document_templates(id, name, code)
        `).eq("order_id",e).order("created_at",{ascending:!1});if(o)throw o;return a},enabled:!!e})}function E(){const e=m();return _({mutationFn:async({documentId:a})=>{const{data:o,error:n}=await t.from("generated_documents").select("id, order_id, template_id").eq("id",a).maybeSingle();if(n)throw n;if(!o)throw new Error("Документ не найден");if(!o.order_id||!o.template_id)throw new Error("У документа нет order_id или template_id — перегенерация невозможна");const{data:d,error:r}=await t.functions.invoke("canonical-document-generate-strict",{body:{order_id:o.order_id,template_id:o.template_id,mode:"generate"}});if(r)throw new Error(await i(r,d));return d},onSuccess:()=>{e.invalidateQueries({queryKey:["generated-documents"]}),c.success("Документ перегенерирован")},onError:a=>{console.error("Resend error:",a),c.error((a==null?void 0:a.message)||"Ошибка перегенерации документа")}})}export{y as D,E as a,g as b,w as c,q as u};
