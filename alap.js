function rendel(event){
    event.preventDefaul()
    //alert("hello")

    let ar=18000
    if (document.getElementById("daik").checked)
        ar=1945
    let db=document.getElementById("db").value
    ar=ar*db

    document.getElementById("Kiiras").innerHTML`
        <div>Megrendelő neve: ${document.getElementById ("nev").value}<div>
        <div>Fizetendő összeg:${ar} ft<div>
    `
}