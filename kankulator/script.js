let inp1 = document.querySelector('#inp1')
let inp2 = document.querySelector('#inp2')
let plus = document.querySelector('.plus')
let minus = document.querySelector('.minus')
let kopytma = document.querySelector('.kopytma')
let boluv = document.querySelector('.boluv')
let h1 = document.querySelector('h1')


plus.addEventListener('click', ()=>{
    let num1 =  Number(inp1.value)
    let num2 =  Number(inp2.value);
    h1.innerHTML = num1+num2

})

minus.addEventListener('click', ()=>{
    let num1 =  Number(inp1.value)
    let num2 =  Number(inp2.value);
    h1.innerHTML = num1-num2

})
kopytma.addEventListener('click', ()=>{
    let num1 =  Number(inp1.value)
    let num2 =  Number(inp2.value);
    h1.innerHTML = num1*num2

})
boluv.addEventListener('click', ()=>{
    let num1 =  Number(inp1.value)
    let num2 =  Number(inp2.value);
    h1.innerHTML = num1/num2

})