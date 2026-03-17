let title = document.getElementById('title');
let price = document.getElementById('price');
let taxes = document.getElementById('taxes');
let ads = document.getElementById('ads');
let discount = document.getElementById('discount');
let total = document.getElementById('total');
let count = document.getElementById('count');
let category = document.getElementById('category');
let submit = document.getElementById('submit');

let mood = "create";
let tmp;
// total
function getTotal()
{
    if(price.value != '')
    {
        let result = (+price.value + +taxes.value + +ads.value) - (+discount.value);
        total.innerHTML = result;
        total.style.backgroundColor = 'rgb(5, 150, 5)';
    }
    else{
        total.style.backgroundColor = 'rgb(160, 12, 12)';
        total.innerHTML = '';
    }
}

// create product
let data;
if(localStorage.product != null)
{
    data = JSON.parse(localStorage.product);
}
else
{
    data = [];
}
submit.onclick = function()
{
let newdata =
{
title:title.value,
taxes:taxes.value,
price:price.value,
ads:ads.value,
discount:discount.value,
total: total.innerHTML,
count:count.value,
category:category.value,
}


// count
if(title.value != '' && category.value != '' && price.value != '' && +count.value < 100){
if(mood === 'create'){

    if(newdata.count > 1){
        for(let i = 0; i < newdata.count; i++){
            data.push(newdata);
        }
    } else {
        data.push(newdata);
    }

} else {
    data[tmp] = newdata;
    mood = 'create';
    submit.innerHTML = "Create";
    count.style.display = "block";
}
cleardata();
}
localStorage.setItem('product',JSON.stringify(data));


showdata();
}

// clear inputs
function cleardata()
{
    title.value='';
    taxes.value='';
    price.value='';
    ads.value='';
    discount.value='';
    total.innerHTML='';
    count.value='';
    category.value='';
    total.style.backgroundColor = 'rgb(160, 12, 12)';
}

// read
function showdata()
{
    let table = '';
    for (let i=0;i<data.length;i++)
    {
        table +=`
        <tr>
            <td>${i+1}</td>
                        <td>${data[i].title}</td>
                        <td>${data[i].price}</td>
                        <td>${data[i].taxes}</td>
                        <td>${data[i].ads}</td>
                        <td>${data[i].discount}</td>
                        <td>${data[i].total}</td>
                        <td>${data[i].category}</td>
                        <td><button onclick="updatedata(${i})">update</button></td>
                        <td><button onclick="deleteitem(${i})" >delete</button></td>
                    </tr>`
    }
document.getElementById('tbody').innerHTML = table;
let btndelete = document.getElementById('deleteall');
if(data.length > 0)
{
    btndelete.style.display = "block";
btndelete.innerHTML=`<a onclick="deleteall()" >Delete All(${data.length})</a>`;
}
else{
btndelete.innerHTML='';
btndelete.style.display = "none";
}
}
showdata();

// delete item
function deleteitem(i)
{
    data.splice(i,1);
    localStorage.product = JSON.stringify(data);
    showdata();
}

// delete all
function deleteall()
{
localStorage.clear();
data.splice(0);
showdata();
}

// update
function updatedata(i)
{
    title.value = data[i].title;
    price.value = data[i].price;
    category.value = data[i].category;
    ads.value = data[i].ads;
    discount.value = data[i].discount;
    taxes.value = data[i].taxes;
    count.style.display = "none";
    mood = 'update';
    tmp = i;
    submit.innerHTML = 'update';
    getTotal();
    scroll({
        top:0,
        behavior:"smooth",
    })
    

}
// search


let moodsearch = 'title';

function searchbytype(id)
{
    let search = document.getElementById('srch');
    if (id == 'btntit' )
    {
        moodsearch = 'title';
        search.placeholder = 'search by title';
    }
    else
    {
        moodsearch = 'category';
        search.placeholder = 'search by category';
    }
    search.focus();
    search.value = '';
    showdata();
}

function searchdata(value)
{
    let table ='';



    if(moodsearch == 'title')
    {
        for(let i=0; i<data.length; i++)
        {
        if(data[i].title.toLowerCase().includes(value.toLowerCase()))
    {
        table +=`
        <tr>
            <td>${i+1}</td>
                        <td>${data[i].title}</td>
                        <td>${data[i].price}</td>
                        <td>${data[i].taxes}</td>
                        <td>${data[i].ads}</td>
                        <td>${data[i].discount}</td>
                        <td>${data[i].total}</td>
                        <td>${data[i].category}</td>
                        <td><button onclick="updatedata(${i})">update</button></td>
                        <td><button onclick="deleteitem(${i})" >delete</button></td>
                    </tr>`
    }
    }
}
    else{
        for(let i=0; i<data.length; i++)
        {
        if(data[i].category.toLowerCase().includes(value.toLowerCase()))
    {
        table +=`
        <tr>
            <td>${i+1}</td>
                        <td>${data[i].title}</td>
                        <td>${data[i].price}</td>
                        <td>${data[i].taxes}</td>
                        <td>${data[i].ads}</td>
                        <td>${data[i].discount}</td>
                        <td>${data[i].total}</td>
                        <td>${data[i].category}</td>
                        <td><button onclick="updatedata(${i})">update</button></td>
                        <td><button onclick="deleteitem(${i})" >delete</button></td>
                    </tr>`
    }
    }
}
document.getElementById('tbody').innerHTML = table;
}
// clean data