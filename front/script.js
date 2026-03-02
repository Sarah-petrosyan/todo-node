const $ =s => document.querySelector(s)
let cardEL=$('#cards')
fetch('http://localhost:3000/products').then(res=>{
   return res.json()
}).then(data=>{
    cardEL.innerHTML = data.map(p => `
  <div class="card" data-id="${p.id}">
    <div class="row">
      <div>
        <div class="name">${p.title}</div>
        <div class="meta">${p.brand} • <span class="pill">${p.price}</span> • Stock: ${p.stock}</div>
      </div>
      <div class="btns">
        <button class="btn-view" data-action="view">View</button>
        <button class="btn-del" data-action="delete" data-name="${p.title}">Delete</button>
      </div>
    </div>
  </div>
`).join('')
})




cardEL.onclick=function(e){
    const dataName=e.target.getAttribute('data-action')
    console.log(dataName)

    if(!dataName){
        return
    }
    const card = e.target.closest('.card')
    const id = +(card.getAttribute('data-id'))

    if(dataName==='view'){
        openModal()
        fetch(`http://localhost:3000/product/${id}`).then(res=>{
           return res.json()
        }).then(product=>{
            $('#modalBody').innerHTML = `
            <div class="name">${product.title}</div>
            <p class="meta">Brand: <b>${product.brand}</b></p>
            <p class="meta">Price: <b>$${product.price}</b></p>
            <p class="meta">Stock: <b>${product.stock}</b></p>
        `
            $('#modalActions').innerHTML = `
        <button class="btn-ghost" data-action="close">Close</button>
    `
        })


        closeModal()
    }else if(dataName==='delete'){
        openModal()



        $('#modalBody').innerHTML = `
        <p>Delete <b>${e.target.getAttribute('data-name')}</b>?</p>
        `
        $('#modalActions').innerHTML = `
        <button class="confirm" data-action="confirm-delete" data-id="${id}">Confirm</button>
        <button class="btn-ghost" data-action="close">Cancel</button>
    `
        closeModal()
        confirmDelete()

    }
}
//
$('#backdrop').onclick = function (e) {
    if (e.target.getAttribute('data-action') === 'close') {
        $("#backdrop").style.display = 'none'
    }
}

function openModal(){
    $("#backdrop").style.display='flex'
}

function closeModal(){
    $('#modalClose').onclick=function(e){
        $("#backdrop").style.display='none'
    }
}

function confirmDelete() {
    $('.confirm').onclick = function (e) {
        const id = e.target.getAttribute('data-id')

        fetch(`http://localhost:3000/product/${id}`,{
            method:"DELETE"
        }).then(res=>res.json()).then(res=>{
            $(`.card[data-id="${id}"]`).remove()
            $("#backdrop").style.display = 'none'
        })


    }
}

