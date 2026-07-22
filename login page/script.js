// ===============================
// Smart Helmet Dashboard JS
// Shows default values until Firebase/ESP8266 is connected
// ===============================

// Current Date & Time
function updateDateTime() {
    const now = new Date();

    document.getElementById("time").innerHTML = now.toLocaleTimeString();
    document.getElementById("date").innerHTML = now.toDateString();
}

setInterval(updateDateTime, 1000);
updateDateTime();

// ===============================
// Default Dashboard Values
// ===============================

document.getElementById("speed").innerHTML = "0 km/h";
document.getElementById("distance").innerHTML = "0 km";
document.getElementById("totalDistance").innerHTML = "0 km";

document.getElementById("helmetStatus").innerHTML = "OFF";
document.getElementById("bikeStatus").innerHTML = "Stopped";
document.getElementById("connection").innerHTML = "Offline";

document.getElementById("battery").innerHTML = "100%";

document.getElementById("mpuStatus").innerHTML = "Offline";
document.getElementById("mpuValue").innerHTML = "--";

document.getElementById("adxlStatus").innerHTML = "Offline";
document.getElementById("adxlValue").innerHTML = "--";

document.getElementById("gpsStatus").innerHTML = "Offline";
document.getElementById("gpsValue").innerHTML = "--";

document.getElementById("gsmStatus").innerHTML = "Offline";
document.getElementById("gsmValue").innerHTML = "--";

document.getElementById("footerHelmet").innerHTML = "OFF";
document.getElementById("footerBike").innerHTML = "Stopped";
document.getElementById("internet").innerHTML = "Offline";

document.getElementById("lastUpdate").innerHTML = "--";

// ===============================
// Internet Status
// ===============================

window.addEventListener("online", function () {
    document.getElementById("internet").innerHTML = "Online";
});

window.addEventListener("offline", function () {
    document.getElementById("internet").innerHTML = "Offline";
});

console.log("Smart Helmet Dashboard Ready");
function showPage(pageId) {

    // Hide all pages
    document.querySelectorAll(".page").forEach(page => {
        page.style.display = "none";
    });

    // Show selected page
    document.getElementById(pageId).style.display = "block";

    // Remove active class from all menu items
    document.querySelectorAll(".sidebar li").forEach(item => {
        item.classList.remove("active");
    });

    // Add active class to clicked menu
    event.currentTarget.classList.add("active");

    // Reload map when GPS page opens
    if (pageId === "gps") {
        document.getElementById("map").src =
            "https://maps.google.com/maps?q=22.3039,70.8022&z=15&output=embed";
    }

}
function toggleTheme(){

    document.body.classList.toggle("dark-mode");

    let text=document.getElementById("themeText");

    if(document.body.classList.contains("dark-mode")){

        text.innerHTML="Dark Mode";

        localStorage.setItem("theme","dark");

    }else{

        text.innerHTML="Light Mode";

        localStorage.setItem("theme","light");

    }

}

// Load saved theme

window.onload=function(){

    if(localStorage.getItem("theme")=="dark"){

        document.body.classList.add("dark-mode");

        document.getElementById("themeToggle").checked=true;

        document.getElementById("themeText").innerHTML="Dark Mode";

    }

}
function searchPage(event){

    if(event.key === "Enter"){

        let text = document.getElementById("searchBox").value.toLowerCase().trim();

        if(text=="dashboard"){
            showPage("dashboard");
        }
        else if(text=="ride" || text=="live ride"){
            showPage("liveride");
        }
        else if(text=="gps" || text=="map" || text=="location"){
            showPage("gps");
        }
        else if(text=="sensor" || text=="sensors"){
            showPage("sensors");
        }
        else if(text=="analytics" || text=="graph"){
            showPage("analytics");
        }
        else if(text=="settings" || text=="setting"){
            showPage("settings");
        }
        else{
            alert("Section not found!");
        }

        document.getElementById("searchBox").value="";
    }

}
// Speed Chart
new Chart(document.getElementById("speedChart"),{

type:'line',

data:{

labels:["10:00","10:05","10:10","10:15","10:20"],

datasets:[{

label:"Speed",

data:[20,45,62,48,70],

borderColor:"blue",

fill:false

}]

}

});

// Distance Chart
new Chart(document.getElementById("distanceChart"),{

type:'bar',

data:{

labels:["Mon","Tue","Wed","Thu","Fri"],

datasets:[{

label:"Distance (km)",

data:[12,18,25,16,30],

backgroundColor:"green"

}]

}

});

// Battery
new Chart(document.getElementById("batteryChart"),{

type:'line',

data:{

labels:["10","11","12","1","2"],

datasets:[{

label:"Battery",

data:[100,95,90,84,80],

borderColor:"red",

fill:false

}]

}

});

// Ride Time
new Chart(document.getElementById("rideChart"),{

type:'pie',

data:{

labels:["Morning","Afternoon","Evening"],

datasets:[{

data:[35,40,25],

backgroundColor:["blue","orange","green"]

}]

}

});