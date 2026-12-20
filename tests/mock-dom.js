var window = globalThis;
var location = {hash:'#overview'};
var storage = {};
var localStorage = {getItem:k=>storage[k]??null,setItem:(k,v)=>storage[k]=v};
var elements = new Map();
function element(k){if(!elements.has(k))elements.set(k,{dataset:{},innerHTML:'',textContent:'',hidden:false,style:{},classList:{add(){},remove(){},toggle(){}},setAttribute(){},removeAttribute(){},addEventListener(){},focus(){},scrollIntoView(){}});return elements.get(k)}
var document={querySelector:element,querySelectorAll:()=>[],getElementById:element,documentElement:element('root'),addEventListener(){},title:''};
var requestAnimationFrame=f=>f();
var scrollTo=()=>{};
var addEventListener=()=>{};
var setTimeout=()=>0,clearTimeout=()=>{};
