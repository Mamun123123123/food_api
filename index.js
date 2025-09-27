let country = ""
let items = document.querySelector(".items")
let input = document.querySelector("#input")
let button = document.querySelector("#btn")

async function food() {
    let data = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${country}`)
    let ob = await data.json()
    let food = ob.meals
    items.innerHTML = ""

    for (let el of food) {
        let div = document.createElement("div")
        let h2 = document.createElement("h2")
        let img = document.createElement("img")

        div.id = "card"
        h2.id = "strMeal"
        img.id="strMealThumb"
        if(el.strMealThumb){
            img.src = el.strMealThumb
        }
        if(el.strMeal){
            h2.textContent = el.strMeal
        }

        div.appendChild(img)
        div.appendChild(h2)
        items.appendChild(div)
        
    }
    
}
button.addEventListener("click",()=>{
    country = input.value.trim()
    if(country){
        food()
    }
})
