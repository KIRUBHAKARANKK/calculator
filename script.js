let input=document.querySelector("input")
function addValue(elementVal){
    input.value += elementVal
}
//clear function
function clearVal(){
    input.value="  "
}
//delete char
function deleteCharacter(){
    input.value=input.value.slice(0,input.value.length-1)
}
//== function
function evaluateVal(){
    input.value=eval(input.value)
}