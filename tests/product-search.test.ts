import test from "node:test"
import assert from "node:assert/strict"
import { mapProduct } from "../src/lib/server/mapping.ts"
import { productSearchText } from "../src/lib/product.ts"

const product=mapProduct({id:"bearing",title:"Deep groove ball bearing",handle:"workshop-bearing",description:"For rotating equipment",metadata:{category:"Bearings",collection:"Industrial essentials",material:"Bearing steel",packaging:"Sold individually",specifications:{"Outside diameter":"52 mm"}},options:[{id:"bore",title:"Bore"},{id:"width",title:"Width"}],variants:[{id:"var15",sku:"FG-6205-15",options:[{option_id:"bore",value:"25 mm"},{option_id:"width",value:"15 mm"}],calculated_price:{calculated_amount:12.8}},{id:"var20",sku:"FG-6205-20",options:[{option_id:"bore",value:"25 mm"},{option_id:"width",value:"20 mm"}],calculated_price:{calculated_amount:14.6}}]})

test("the common product search indexes every variant reference and complete technical options",()=>{
  const search=productSearchText(product)
  for(const query of ["fg-6205-15","fg-6205-20","width: 20 mm","bore: 25 mm","outside diameter","52 mm","bearing steel","sold individually","rotating equipment"]){
    assert(search.includes(query),`Search must find ${query}`)
  }
})

test("search retains names, categories and collections without invented technical data",()=>{
  const search=productSearchText(product)
  for(const query of ["deep groove ball bearing","bearings","industrial essentials"])assert(search.includes(query))
  for(const query of ["fg-9999","cotton","60 mm"])assert.equal(search.includes(query),false)
})
