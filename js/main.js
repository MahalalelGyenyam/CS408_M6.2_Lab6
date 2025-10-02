/*
*   JS for this website's button to work.
*
*
*
*/

//Alerts the inner HTML of the label attached to the radio buttons
document.getElementById('jumpscare').addEventListener('click', (event) => {
    //We want a custom effect, so no defaults
    event.preventDefault();

    //Since we have a small list, we can do it the manual way for now. Dunno really how else to do it tbh...
    if (document.getElementById('op1').checked) {
        alert(document.getElementById('Lorem').innerHTML);
    }
    else if(document.getElementById('op2').checked){
        alert(document.getElementById('Ipsum').innerHTML);
    }else{
        alert(document.getElementById('Dolor').innerHTML);
    }
});
