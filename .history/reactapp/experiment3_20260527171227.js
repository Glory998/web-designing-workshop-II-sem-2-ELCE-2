
const bulb = document.getElementById('bulb');
const btn = document.getElementById('toggleBtn');


btn.addEventListener('click', function() {
    
    
    if (bulb.classList.contains('bulb-off')) {
        bulb.classList.remove('bulb-off');
        bulb.classList.add('bulb-on');     // Bulb ko jalana
        btn.innerText = "Turn OFF";         // Button ka text badalna
        btn.style.backgroundColor = "#dc3545"; // Button ka color red karna
    } 
    
    else {
        bulb.classList.remove('bulb-on');
        bulb.classList.add('bulb-off');    
        btn.innerText = "Turn ON";          
        btn.style.backgroundColor = "#007bff";
    }
});