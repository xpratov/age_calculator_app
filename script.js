const inputDay=document.getElementById("inputDay")
const inputMonth=document.getElementById("inputMonth")
const inputYear=document.getElementById("inputYear")

const outputYear=document.querySelectorAll(".dates")[0]
const outputMonth=document.querySelectorAll(".dates")[1]
const outputDay=document.querySelectorAll(".dates")[2]

const warnDay=document.querySelector(".warning:nth-child(1)")
const warnMonth=document.querySelector(".warning:nth-child(2)")
const warnYear=document.querySelector(".warning:nth-child(3)")

const birthDate=new Date(`${inputYear}-${inputMonth}-${inputDay}`)


const nowDate=new Date()
let isOkay=0

function warning(nth){
  const warnDate=document.querySelectorAll(`.warning`)[nth]  
  const labelDate=document.querySelectorAll("header label")[nth]
  const inputDate=document.querySelectorAll("header input")[nth]
  warnDate.classList.remove("hidden")
  labelDate.style.color="var(--red-warning)"
  inputDate.style.border="1px solid var(--red-warning)"
}
function notWarning(nth){
  const warnDate=document.querySelectorAll(`.warning`)[nth] 
  const labelDate=document.querySelectorAll("header label")[nth] 
  const inputDate=document.querySelectorAll("header input")[nth]
  warnDate.classList.add("hidden")
  labelDate.style.color="gray"
  inputDate.style.border="1px solid grey"
  isOkay+=1
}

const handleButton=()=>{  
  inputDay.value && inputDay.value<32 && inputDay.value>0? notWarning(0) : warning(0)
  inputMonth.value && inputMonth.value<13 && inputMonth.value>0? notWarning(1) : warning(1)
  inputYear.value && inputYear.value<2026? notWarning(2) : warning(2)
  if (isOkay!=3){
    isOkay=0
    return
  }
  const birthDate=new Date(inputYear.value, inputMonth.value-1, inputDay.value)
  
  let leftYear= nowDate.getFullYear() - birthDate.getFullYear()
  let leftMonth= nowDate.getMonth() - birthDate.getMonth()
  let leftDay= nowDate.getDate() - birthDate.getDate()

  if (leftMonth<0){
    leftYear--
    leftMonth+=12
  }
  if (leftDay<0){
    leftMonth--
    leftDay+= new Date(nowDate.getFullYear(), nowDate.getMonth(), 0).getDate()
  }

  outputDay.innerHTML=leftDay;
  outputMonth.innerHTML=leftMonth;
  outputYear.innerHTML=leftYear;
}


