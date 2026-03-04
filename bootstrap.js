document.getElementById("userForm").addEventListener("submit",function(e){
    // Close refresh page
    e.preventDefault();
      var USDoller= new Intl.NumberFormat("en-US",{
        style: "currency", currency:"USD",
    });
    var fullname = document.getElementById("fullname").value;
    var gender = document.querySelector('input[name="gender"]:checked').value;
    var salary = document.getElementById("salary").value;
    var dob = document.getElementById("dob").value;
    var position = document.getElementById("position").value;
    var description = document.getElementById("des").value
    document .getElementById("result").innerHTML =`
    <div class="alert alert-success">
     <button type="button" class="btn-close position-absolute top-0 end-0 m-3" data-bs-dismiss="alert" aria-label="Close"></button>
     <h5 class="text-primary">Submit result information:</h5>
     <p><strong>Full Name            :</strong> ${fullname}</p>
     <p><strong>Gender               :</strong> ${gender}</p>
     <p><strong>Salary               :</strong> ${USDoller.format(salary)}</p>
     <p><strong>Date of Birth        :</strong> ${dob}</p>
     <p><strong>Position             :</strong> ${position}</p>
     <p><strong>Description          :</strong> ${description}</p>
    </div>
    ` 
});
