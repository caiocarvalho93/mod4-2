const itemInfo = document.getElementById("itemInfo");
const addButton = document.getElementById("addButton");
const removeButton = document.getElementById("removeButton");
const shoppingListElement = document.getElementById("shoppingList");

let shoppingList = [];

// Add an item to the shopping list
function addItem(item) {
    item = item.trim(); 
    if (!item) {
        alert("enter item here");
        return;
    }

    // Check for duplicates (case-insensitive)
    const exists = shoppingList.some(existingItem => existingItem.toLowerCase() === item.toLowerCase());
    if (exists) {
        alert("item already in this b!");
        return;
    }

    shoppingList.push(item);

    const li = document.createElement("li");
    li.textContent = item;
    shoppingListElement.appendChild(li);

    itemInfo.value = ""; 
}

function removeItem() {
    if (shoppingList.length === 0) {
        alert("add something to cart before trying to erase it dummy");
        return;
    }

    shoppingList.pop();
    shoppingListElement.removeChild(shoppingListElement.lastChild);
}

//missi function
function filterItems(searchWord) {
    searchWord = searchWord.trim().toLowerCase();
    return shoppingList.filter(item => item.toLowerCase().includes(searchWord));
}

addButton.addEventListener("click", () => addItem(itemInfo.value.trim()));
removeButton.addEventListener("click", removeItem);

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

searchButton.addEventListener("click", () => {

    //so here after button is clicked ill run this again
    const results = filterItems(searchInput.value);
    shoppingListElement.innerHTML = "";
    //ul in back while list in front deleted when i type correct filter/click/erase..in my new filter box that was missing. 
    results.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        shoppingListElement.appendChild(li);
    });
});

// dont forget to use .trim to remove spaces
// then run remove if clicked 

// group notes
// if (!shoppingList.includes(item.toLowerCase())) {
//     shoppingList.push(item.toLowerCase())
//     displayList();
// } else {
//     alert("Item already exists in list.")
// }
