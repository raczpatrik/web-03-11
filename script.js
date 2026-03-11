const url = "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&daily=sunset,sunrise,temperature_2m_max,temperature_2m_min&hourly=temperature_2m,rain&current=temperature_2m,rain&timezone=Europe%2FBerlin&forecast_days=1"
fetch(url)
    .then(response => response.json())
    .then(lola =>{
        const ido = lola.daily.time[0]
        const napkelte = lola.daily.sunrise[0]
        const napnyugta = lola.daily.sunset[0]
        const homerseklet = lola.daily.temperature_2m_max[0]

        document.getElementById("datum").innerText = "Mai dátum: " + ido
        document.getElementById("napkelte").innerText = "Napkelte: " + napkelte.split("T")[1]
        document.getElementById("napnyugta").innerText = "Napnyugta: " + napnyugta.split("T")[1]
        document.getElementById("maxho").innerText = "Max hő: " + homerseklet + "°C"
    })