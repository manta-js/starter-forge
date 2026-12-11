import test from "node:test"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { runInNewContext } from "node:vm"
import { createElement, type ComponentType, type ReactNode } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import ts from "typescript"
import { productQuantityState } from "../src/lib/commerce.ts"
import { productVariantView } from "../src/lib/product.ts"
import { money } from "../src/lib/data.ts"

test("PDP selector Black to White updates both photos, colour, price, SKU and add identity, with safe fallback", () => {
  const product={id:"product",name:"Native product",color:"Slate",image:"https://cdn.example.test/product.png",collection:"Collection",price:11,description:"Native details",specifications:[],variants:[
    {id:"black",sku:"BLACK",size:"Color: Black",price:23,options:[{title:"Color",value:"Black"}],image:"https://cdn.example.test/black.png"},
    {id:"white",sku:"WHITE",size:"Color: White",price:29,options:[{title:"Colour",value:"White"}],image:"https://cdn.example.test/white.png"},
    {id:"plain",sku:"PLAIN",size:"Size: M",price:37,options:[{title:"Size",value:"M"}]},
  ]}
  const original=JSON.stringify(product)
  const state:unknown[]=[],batches:unknown[]=[]
  let cursor=0,choose:(id:string)=>void=()=>{throw new Error("Variant selector absent")},add:()=>void=()=>{},disabled=false
  const require=createRequire(import.meta.url),cjsModule={exports:{} as Record<string,unknown>}
  const demo={business:false,products:[],lines:[],recovery:{pending:false},extensions:{},href:(path:string)=>path,price:()=>product.price,add:(lines:unknown)=>{batches.push(lines)}}
  const wrapper=({children}:{children?:ReactNode})=>createElement("div",null,children)
  const components=new Proxy({}, {get:()=>wrapper})
  const button=(props:{children?:ReactNode;onClick?:()=>void;disabled?:boolean})=>{
    const children=Array.isArray(props.children)?props.children:[props.children]
    if(children.some(value=>typeof value==="string"&&value.includes("Add to cart"))){add=props.onClick??(()=>{});disabled=Boolean(props.disabled)}
    return wrapper(props)
  }
  const code=ts.transpileModule(readFileSync(new URL("../src/components/storefront.tsx",import.meta.url),"utf8"),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2021}}).outputText
  runInNewContext(code,{module:cjsModule,exports:cjsModule.exports,require:(id:string)=>{
    if(id==="react")return {...require(id),useState:(initial:unknown)=>{const index=cursor++;if(!(index in state))state[index]=initial;return[state[index],(value:unknown)=>{state[index]=value}]}}
    if(id==="react/jsx-runtime")return require(id)
    if(id==="next/link")return {__esModule:true,default:wrapper}
    if(id==="@/lib/demo-store")return {useDemo:()=>demo}
    if(id==="@/lib/commerce")return {productQuantityState}
    if(id==="@/lib/data")return {money}
    if(id==="@/lib/product")return {productVariantView}
    if(id==="@/components/ui/button")return {Button:button}
    if(id==="./shared")return {...components,ProductPhoto:({product}:{product:{image:string;color:string}})=>createElement("img",{className:"product-photo",src:product.image,alt:product.color}),VariantSelector:(props:{onValueChange:(id:string)=>void})=>{choose=props.onValueChange;return null},Quantity:wrapper,QuoteRequest:wrapper,Notice:wrapper}
    return components
  }})
  const render=()=>{cursor=0;return renderToStaticMarkup(createElement(cjsModule.exports.ProductPage as ComponentType<{product:typeof product}>,{product}))}
  const expectView=(html:string,color:string,image:string,price:number,sku?:string)=>{
    assert.deepEqual([...html.matchAll(/<img[^>]*src="([^"]+)"/g)].map(value=>value[1]),[image,image])
    assert.match(html,new RegExp(`Color: <span[^>]*>${color}</span>`));assert(html.includes(`${color} · Front view`));assert(html.includes(money(price)))
    if(sku)assert(html.includes(`SKU: ${sku}`));else assert(!html.includes("SKU:"))
  }
  expectView(render(),"Black",product.variants[0].image!,23,"BLACK")
  choose("white");expectView(render(),"White",product.variants[1].image!,29,"WHITE");add()
  assert.equal((batches[0] as {variantId:string}[])[0].variantId,"white")
  choose("plain");expectView(render(),"Slate",product.image,37,"PLAIN")
  choose("unknown");expectView(render(),"Slate",product.image,11);assert.equal(disabled,true)
  assert.equal(JSON.stringify(product),original)
})
