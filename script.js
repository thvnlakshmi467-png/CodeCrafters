// Login functionality
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.querySelector('.login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            // Simple validation (in real app, this would be server-side)
            if (email && password) {
                // Store login state
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                
                // Redirect to dashboard
                window.location.href = 'dashboard.html';
            } else {
                alert('Please enter both email and password');
            }
        });
    }
    
    // Check if user is logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn && window.location.pathname.includes('dashboard.html')) {
        window.location.href = 'index.html';
    }
});

// Sign out function
function signOut() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    window.location.href = 'index.html';
}

// Dashboard functions
function identifyRecipe() {
    alert('Identify Recipe feature coming soon!');
}

function createRecipe() {
    alert('Create Recipe feature coming soon!');
}

function generateRecipe(){

let ingredients = document.getElementById("ingredients").value;
let preference = document.getElementById("preference").value;

if(ingredients.trim() === ""){
    document.getElementById("recipeOutput").innerHTML="Please enter ingredients.";
    return;
}

let ingredientList = ingredients.split(",");

let recipeName = ingredientList[0].trim() + " Special Delight";

let recipe = `
<h2>${recipeName}</h2>

<h3>Ingredients</h3>
<ul>
${ingredientList.map(item => `<li>${item.trim()}</li>`).join("")}
</ul>

<h3>Cooking Process</h3>
<ol>
<li>Wash and prepare all the ingredients.</li>
<li>Heat oil in a pan and add chopped vegetables or main ingredients.</li>
<li>Add spices and seasoning according to taste.</li>
<li>Cook the ingredients for 10-15 minutes while stirring.</li>
<li>Add salt and preference style (${preference}) adjustments if needed.</li>
<li>Serve hot and enjoy your homemade recipe.</li>
</ol>

<h3>Estimated Cooking Time</h3>
<p>20 - 30 minutes</p>

<h3>Nutritional Benefits</h3>
<p>This dish provides carbohydrates, vitamins, minerals and energy depending on the ingredients used.</p>
`;

document.getElementById("recipeOutput").innerHTML = recipe;

}