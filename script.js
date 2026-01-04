// scr_country = "USD"
// dest_country = "INR"
// amount = 1
baseurl = `https://v6.exchangerate-api.com/v6/24b41a7f7e67d007ffa8c915/pair/`

const dropdowns = document.querySelectorAll(".dropdown select")
const btn = document.querySelector("form button")
const fromcurr = document.querySelector(".from select")
const tocurr = document.querySelector(".to select")
const msg = document.querySelector(".msg")
const finalmsg = document.querySelector(".final")
const finalamtmsg = document.querySelector(".finalamt")

for (let select of dropdowns){
    for (currcode in currencyData) {
        let newoption = document.createElement("option")
        newoption.innerText = currencyData[currcode].name
        newoption.value = currcode
        if (select.name === "from" && currcode === "USD"){
            newoption.selected = "selected"
        }else if (select.name === "to" && currcode === "INR"){
            newoption.selected = "selected"
        }
        select.append(newoption)
    }

    select.addEventListener("change", (evt) => {
        updateflag(evt.target)
    })
}

const updateflag = (element) => {
    let currcode = element.value
    let countrycode = currencyData[currcode].flag
    let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`
    let img = element.parentElement.querySelector("img")
    img.src = newsrc
}


btn.addEventListener("click", async(evt) => {
    evt.preventDefault()
    let amount = document.querySelector(".amount input")
    let amtval = amount.value
    if (amtval === "" || amtval < 1){
        amtval = 1
        amount.value = "1"
    }

    const URL = `${baseurl}${fromcurr.value}/${tocurr.value}/${amtval}`
    let response = await fetch(URL)
    let data = await response.json()
    let rate = data[tocurr.value]

    exc_rate = data.conversion_rate
    exc_amt = data.conversion_result
    msg.innerText = `1 ${fromcurr.value} = ${exc_rate} ${tocurr.value}`
    finalmsg.innerText = `Exchanged amount for ${amtval} ${fromcurr.value}`
    finalamtmsg.innerText = `${exc_amt} ${tocurr.value}`
})