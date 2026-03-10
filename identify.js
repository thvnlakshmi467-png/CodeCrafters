const recipes = [

{
name:"Idly sambar",
image:"https://images.unsplash.com/photo-1630383249896-424e482df921",
ingredients:["Rice","Urad dal","Potato","Onion","Mustard seeds"],
process:"Prepare dosa batter by soaking rice and dal overnight. Grind and ferment. Cook dosa on hot pan and add potato masala filling."
},

{
name:"Paneer Butter Masala",
image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398",
ingredients:["Paneer","Tomato","Butter","Cream","Spices"],
process:"Prepare tomato gravy with butter and spices. Add paneer cubes and cook for 10 minutes. Finish with cream."
},

{
name:"Vegetable Fried Rice",
image:"https://images.unsplash.com/photo-1603133872878-684f208fb84b",
ingredients:["Rice","Carrot","Beans","Capsicum","Soy sauce"],
process:"Heat oil in pan, fry vegetables, add cooked rice and soy sauce. Mix well and cook for 5 minutes."
},

{
name:"Chicken Tikka",
image:"https://images.unsplash.com/photo-1628294895950-9805252327bc",
ingredients:["Chicken","Rice","Yogurt","Spices","Onion"],
process:"Cook marinated chicken with spices. Layer with rice and cook on dum for rich flavor."
},

{
name:"Margherita Pizza",
image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002",
ingredients:["Pizza dough","Tomato sauce","Mozzarella","Basil"],
process:"Spread sauce on dough, add mozzarella cheese and fresh basil leaves. Bake in oven at 220°C for 12 minutes until crust is crispy."
}

];

document.addEventListener("DOMContentLoaded",function(){

const container=document.getElementById("recipeContainer");

recipes.forEach((recipe,index)=>{

const card=document.createElement("div");
card.className="recipe-card";

card.innerHTML=`
<img src="${recipe.image}" class="recipe-img">
<h3>${recipe.name}</h3>
<button onclick="openRecipe(${index})">View Recipe</button>
`;

container.appendChild(card);

});

});

function openRecipe(index){

const recipe=recipes[index];

document.getElementById("recipeName").innerText=recipe.name;
document.getElementById("recipeImage").src=recipe.image;

const list=document.getElementById("ingredientsList");
list.innerHTML="";

recipe.ingredients.forEach(item=>{
let li=document.createElement("li");
li.innerText=item;
list.appendChild(li);
});

document.getElementById("recipeProcess").innerText=recipe.process;

document.getElementById("recipeDetails").style.display="block";

}

function closeRecipe(){
document.getElementById("recipeDetails").style.display="none";
}