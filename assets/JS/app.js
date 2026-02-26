
let cl = console.log;

let tablecontainer = document.getElementById('tablecontainer');
let studntform = document.getElementById('studntform');
let fname = document.getElementById('fname');
let lname = document.getElementById('lname');
let email = document.getElementById('email');
let contact = document.getElementById('contact');
let btnadd = document.getElementById('btnadd');
let btnupdate = document.getElementById('btnupdate');

let stdarr;
if (localStorage.getItem('stdarr')) {
    stdarr = JSON.parse(localStorage.getItem('stdarr'))
} else {
    stdarr = []
}

function addarrtolocalstorage() {
    localStorage.setItem('stdarr', JSON.stringify(stdarr))
}

function snakbar(msg, icon) {
    Swal.fire({
        text: msg,
        icon: icon,
        timer: 3000
    });
}


function createtable(arr) {
    let result = ``

    arr.forEach((ele, i) => {
        result += `
                                    <tr id = "${ele.stdid}">
                                        <td>${i + 1}</td>
                                        <td>${ele.fname} ${ele.lname}</td>
                                        <td>${ele.email}</td>
                                        <td>${ele.contact}</td>
                                        <td><i onclick = "onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                                        <td><i onclick = "onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i></td>
                                    </tr>
        `
    })
    tablecontainer.innerHTML = result;
}

function onaddstudent(eve) {
    eve.preventDefault()
    let obj = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        stdid: Date.now().toString()
    }
    studntform.reset()

    stdarr.push(obj)
    addarrtolocalstorage()

    let tr = document.createElement('tr');
    tr.id = obj.stdid;
    tr.innerHTML = `
                                        <td>${stdarr.length}</td>
                                        <td>${obj.fname} ${obj.lname}</td>
                                        <td>${obj.email}</td>
                                        <td>${obj.contact}</td>
                                        <td><i onclick = "onEdit(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i></td>
                                        <td><i onclick = "onRemove(this)" class="fa-solid fa-trash fa-2x text-danger"></i></td>
    `

    tablecontainer.append(tr);

    snakbar(`The student ${obj.fname} ${obj.lname} is Added successfully...`, 'success')
}

function onRemove(eve) {
    let remove_id = eve.closest('tr').id;
    let getconfirm = confirm('Are you sure do you want do delete this student..')

    if (getconfirm) {
        let getindex = stdarr.findIndex((ele) => ele.stdid === remove_id);
        let std = stdarr.splice(getindex, 1);
        addarrtolocalstorage();

        eve.closest('tr').remove();

        let tds = [...document.querySelectorAll('#tablecontainer tr td:first-child')]
        tds.forEach((ele, i) => {
            ele.innerText = i + 1
        })

        snakbar(`The student ${std[0].fname} ${std[0].lname} is Removed successfully...`, 'success')
    }
}

function onEdit(eve) {
    let edit_id = eve.closest('tr').id;
    localStorage.setItem('edit_id', edit_id)
    let edit_obj = stdarr.find((ele) => ele.stdid === edit_id)

    fname.value = edit_obj.fname;
    lname.value = edit_obj.lname;
    email.value = edit_obj.email;
    contact.value = edit_obj.contact;

    btnadd.classList.add('d-none')
    btnupdate.classList.remove('d-none')
}

function onupdatestd(eve) {
    let updated_id = localStorage.getItem('edit_id')
    localStorage.removeItem('edit_id')

    let updated_obj = {
        fname: fname.value,
        lname: lname.value,
        email: email.value,
        contact: contact.value,
        stdid: updated_id
    }
    studntform.reset();
    let getindex = stdarr.findIndex((ele) => ele.stdid === updated_id)
    stdarr[getindex] = updated_obj;
    addarrtolocalstorage();

    let tr = [...document.getElementById(updated_id).children]
    tr[1].innerText = `${updated_obj.fname} ${updated_obj.lname}`;
    tr[2].innerText = updated_obj.email;
    tr[3].innerText = updated_obj.contact;

    btnadd.classList.remove('d-none')
    btnupdate.classList.add('d-none')

    snakbar(`The student ${updated_obj.fname} ${updated_obj.lname} is Updated successfully...`, 'success')
}

createtable(stdarr);
studntform.addEventListener('submit', onaddstudent)
btnupdate.addEventListener('click', onupdatestd)