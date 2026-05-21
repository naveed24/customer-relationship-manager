

let updateId = null;

const apiUrl = "http://localhost:8080/customers";


// LOAD CUSTOMERS WHEN PAGE LOADS

window.onload = function () {

    getAllCustomers();
};


// GET ALL CUSTOMERS

function getAllCustomers() {

    fetch(apiUrl)

        .then(response => response.json())

        .then(customers => {

            let tableBody =
                document.getElementById(
                    "customerTableBody");

            tableBody.innerHTML = "";

            customers.forEach(customer => {

                tableBody.innerHTML += `

                    <tr>

                        <td>${customer.id}</td>

                        <td>${customer.firstName}</td>

                        <td>${customer.lastName}</td>

                        <td>${customer.email}</td>

                        <td>

                          <button onclick="editCustomer(${customer.id},
                                                     '${customer.firstName}',
                                                     '${customer.lastName}',
                                                     '${customer.email}')">

                                             Edit

                             </button>

                          <button onclick="deleteCustomer(${customer.id})">

                                        Delete

                           </button>

</td>

                    </tr>
                `;
            });

        });
}


// ADD CUSTOMER

function addCustomer() {

    let customer = {

        firstName:
            document.getElementById("firstName").value,

        lastName:
            document.getElementById("lastName").value,

        email:
            document.getElementById("email").value
    };


    fetch(apiUrl, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"
        },

        body: JSON.stringify(customer)
    })

    .then(response => response.json())

    .then(data => {

        alert("Customer Added Successfully");

        getAllCustomers();

        clearForm();
    });
}


//edit customer
function editCustomer(
        id,
        firstName,
        lastName,
        email) {

    updateId = id;

    document.getElementById("firstName").value =
            firstName;

    document.getElementById("lastName").value =
            lastName;

    document.getElementById("email").value =
            email;
}


function updateCustomer() {

    let customer = {

        firstName:
            document.getElementById("firstName").value,

        lastName:
            document.getElementById("lastName").value,

        email:
            document.getElementById("email").value
    };


    fetch(apiUrl + "/" + updateId, {

        method: "PUT",

        headers: {

            "Content-Type": "application/json"
        },

        body: JSON.stringify(customer)
    })

    .then(response => response.json())

    .then(data => {

        alert("Customer Updated Successfully");

        getAllCustomers();

        clearForm();

        updateId = null;
    });
}

// DELETE CUSTOMER

function deleteCustomer(id) {

    fetch(apiUrl + "/" + id, {

        method: "DELETE"
    })

    .then(() => {

        alert("Customer Deleted");

        getAllCustomers();
    });
}


// CLEAR FORM

function clearForm() {

    document.getElementById("firstName").value = "";

    document.getElementById("lastName").value = "";

    document.getElementById("email").value = "";
}