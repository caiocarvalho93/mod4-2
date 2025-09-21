const itemInfo = document.getElementById("itemInfo");
const addButton= document.getElementById("addButton");
const removeButton = document.getElementById("removeButton");
const shoppingList=document.getElementById("shoppingList");


let list =[];

function addItem(item) {
    if(!item) {
        alert("eneter item here" );
        return;
    }
    if (list.includes(item)) {
        alert("item already in this b!")
        return;
    }

    list.push(item);

    const li = document.createElement("li");
    li.textContent = item;
    shoppingList.appendChild(li);

    itemInfo.value=""; 
}

function removeItem() {
    if (list.length === 0) {
        alert("add something to cart before trying to erase it dummy");
        return;
    }

    list.pop();
    shoppingList.removeChild(shoppingList.lastChild);

}

addButton.addEventListener("click", () => addItem(itemInfo.value.trim()));
removeButton.addEventListener("click", removeItem);

//dont forget to use .trip to remove spaces








//group notes
// if (!shoppingList.includes(item.toLowerCase())) {
//     shoppingList.push(item.toLowerCase())
//     displayList();
// } else {
//     alert("Item already exists in list.")
// }

