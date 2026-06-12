function load_data(members, member_body)
{
    for (i=0; i<members.length;i++)
    {
        member=members[i]
        tr=create_tr(member)
        member_body.appendChild(tr)
    }
}
function create_tr(member)
{
    tr=document.createElement("tr")
    td_name=document.createElement("td")
    td_name.innerHTML=member.Name
    tr.appendChild(td_name)
    td_email=document.createElement("td")
    td_email.innerHTML=member.Email
    tr.appendChild(td_email)
    td_gender=document.createElement("td")
    td_gender.innerHTML=member.Gender
    tr.appendChild(td_gender)
    td_birthday=document.createElement("td")
    td_birthday.innerHTML=member.Birthday
    tr.appendChild(td_birthday)
    td_Hobbies=document.createElement("td")
    td_Hobbies.innerHTML=member.Hobbies
    tr.appendChild(td_Hobbies)
    td_Colors=document.createElement("td")
    td_Colors.innerHTML=member.Colors
    tr.appendChild(td_Colors)
    return tr
}

function create_new_member()
{
    name=document.getElementById("Name").value
    email=document.getElementById("Email").value
    gender=document.getElementById("Gender").value
    birthday=document.getElementById("Birthday").value
    hobbies=document.getElementById("Hobbies").value
    colors=document.getElementById("Colors").value
    member={"Name": Name,"Email": Email,"Gender": Gender,"Birthday": Birthday,"Hobbies": Hobbies,"Colors": Colors}
    member_body=document.getElementById("memberbody")
    tr=create_tr(product)
    member_body.appendChild(tr)
}