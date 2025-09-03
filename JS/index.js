var productNameInput=document.getElementById('productName');
var productCategoryInput=document.getElementById('productCategory');
var productDescInput=document.getElementById('productDesc');
var productImageInput=document.getElementById('productImage');
var productPriceInput=document.getElementById('productPrice');
var addProductBtn=document.getElementById('addProductBtn');
var saveProductBtn=document.getElementById('saveProductBtn');
var container=document.getElementById('container');
var regex={

}
if(!localStorage.getItem("products")){
    localStorage.setItem("products","[]")
}
var products=JSON.parse(localStorage.getItem("products"));
display(products);

function ADDProduct(){
    var product={
        name:productNameInput.value,
        price:productPriceInput.value,
        category:productCategoryInput.value,
        desc:productDescInput.value,
        image: productImageInput.files[0] ? "imgs/" + productImageInput.files[0].name : "imgs/default.png"
    }
    products.push(product);
    localStorage.setItem("products",JSON.stringify(products));
    display(products);
    clear();
}
function clear(){
    productNameInput.value='';
    productPriceInput.value='';
    productCategoryInput.value='';
    productDescInput.value='';
    productImageInput.value='';
}
function display(list){
    var result=``;
    for(i=0;i<list.length;i++){
        result+=`<div class="inner col-lg-6 col-md-6">
        <div class="card ">
        <div class="image">
        <img src=${list[i].image} class="card-img-top" alt="A thing"></div>
        <div class="card-body">
        <h5 class="card-title">${list[i].name}</h5>
        <p id="p" class="card-text" onclick="toggle_visibility(this)">${list[i].desc.slice(0,30)}<span id="span" class="d-none">${list[i].desc.slice(30,)}</span>  <i class="fa-solid fa-arrow-up d-none" id="up"></i>    <i class="fa-solid fa-arrow-down" id="down"></i>  </p>
        <h6><span class="fw-bold">Price: </span>${list[i].price}</h6>
        <h6><span class="fw-bold">Category: </span>${list[i].category}</h6>
        </div>
        <div class="d-flex justify-content-around pb-4">
        <a class="btn btn-warning" onclick="updateProduct(${i})" href="#title">Update</a>
        <button class="btn btn-danger" onclick="deleteProduct(${i})">Delete</button>
        </div>
        </div>
        </div>`
    }
    container.innerHTML=result;
}
var saveindex;
function updateProduct(index){
    productNameInput.value=products[index].name;
    productPriceInput.value=products[index].price;
    productCategoryInput.value=products[index].category;
    productDescInput.value=products[index].desc;
    saveProductBtn.classList.remove("d-none");
    addProductBtn.classList.add("d-none");
    saveindex=index;
}
function save(){
    saveChanges(saveindex);
    display(products);
    clear();
}

function saveChanges(){
    var i =saveindex;
    saveProductBtn.classList.add("d-none");
    addProductBtn.classList.remove("d-none");
    products[i].name=productNameInput.value;
    products[i].price=productPriceInput.value;
    products[i].category=productCategoryInput.value;
    products[i].desc=productDescInput.value;
    if(productImageInput.files[0]){
        products[i].image="imgs/"+productImageInput.files[0].name; 
    }
    localStorage.setItem("products",JSON.stringify(products));
    display(products);
    clear();
}




var searchInput = document.getElementById('Search');
function searchProducts() {
    searchTerm=searchInput.value.toLowerCase();
    var filteredProducts =[];
    for (var i = 0; i < products.length; i++) {
        if (products[i].name.toLowerCase().includes(searchTerm)) {
            filteredProducts.push(products[i]);
        }
    }
    display(filteredProducts);
}


function deleteProduct(index){
    products.splice(index,1);
    localStorage.setItem("products",JSON.stringify(products));
    display(products);
}

function validation(input){
    var regex={
        productName:/^[A-Z]{1-1}[a-z]{3-10}" "?[1-9]{1-2}[a-z]{0-10}$/,
        productPrice:/^([1-9]{1-1}[0-9]{2-4}|100000)&/,
        productCategory:/^("TV"|"Mobile"|"SmartWatch")&/
    }
    console.log(regex[input.id].test(input.value))
}















function toggle_visibility(p) {
    // if(e.style.display == 'inline')
    //     e.style.display = 'none';
    // else
    //     e.style.display = 'inLline';
    console.log(p);
    
    console.log(p.children[1]);
    
    p.children[0].classList.toggle("d-none");
    p.children[1].classList.toggle("d-none");
    p.children[2].classList.toggle("d-none");

}