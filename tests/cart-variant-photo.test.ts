import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { runInNewContext } from "node:vm"
import { createElement, type ComponentType, type ReactNode } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"

test("cart renders each native variant photo under its own row without changing the product", () => {
  const product = { id:"product",name:"Product",image:"https://cdn.example.test/product.png",variants:[
    {id:"short",image:"https://cdn.example.test/short.png"},
    {id:"long",image:"https://cdn.example.test/long.png"},
    {id:"plain"},
  ] }
  const lines=["short","long","plain","unknown"].map(variantId=>({id:variantId,productId:product.id,variantId,size:variantId,quantity:1,total:10}))
  const demo={count:4,cartOpen:true,searchOpen:false,lines,companies:[],recovery:{pending:false},subtotal:40,productById:()=>product,href:(path:string)=>path}
  const wrapper=({children,...props}:{children?:ReactNode;[key:string]:unknown})=>createElement("div",{"data-testid":props["data-testid"]},children)
  const components=new Proxy({}, {get:()=>wrapper})
  const require=createRequire(import.meta.url),cjsModule={exports:{} as Record<string,unknown>}
  const code=ts.transpileModule(readFileSync(new URL("../src/components/overlays.tsx",import.meta.url),"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2021}}).outputText
  runInNewContext(code,{module:cjsModule,exports:cjsModule.exports,require:(id:string)=>{
    if(id==="react"||id==="react/jsx-runtime")return require(id)
    if(id==="@/lib/demo-store")return {useDemo:()=>demo}
    if(id==="@/hooks/use-product-search")return {useProductSearch:()=>({products:[],loading:false})}
    if(id==="@/lib/data")return {money:(value:number)=>String(value)}
    if(id==="./shared")return {...components,ProductPhoto:({product}:{product:{image:string}})=>createElement("img",{className:"product-photo",src:product.image}),EmptyPanel:wrapper,Quantity:wrapper,QuoteRequest:wrapper,Notice:wrapper}
    if(id==="./recovery")return {CartRecoveryWidget:()=>null}
    return components
  }})
  const html=renderToStaticMarkup(createElement(cjsModule.exports.Overlays as ComponentType))
  const rows=html.split('data-testid="cart-line-').slice(1)
  assert.equal(rows.length,4)
  for(const [id,image] of [["short","short.png"],["long","long.png"],["plain","product.png"],["unknown","product.png"]]){
    const row=rows.find(value=>value.startsWith(id+'"'))
    assert(row,`Native variant row ${id} missing`)
    assert.equal(row.match(/<img[^>]*src="([^"]+)"/)?.[1],`https://cdn.example.test/${image}`)
  }
  assert.equal(product.image,"https://cdn.example.test/product.png")
})
