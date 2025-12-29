// WRITE YOUR JS CODE HERE


// First Section

let todayBtn = document.querySelector("#today-apod-btn");
let loadBtn = document.querySelector("#load-date-btn");
let dateTitle = document.querySelector("#apod-date");
let dateInputText = document.querySelector("#dateInputText");
let spaceImage = document.querySelector("#apod-image");
let spaceTitle = document.querySelector("#apod-title");
let dateDetails = document.querySelector("#apod-date-detail");
let spaceExplanation = document.querySelector("#apod-explanation");
let copyRight = document.querySelector("#apod-copyright");
let dateInfo = document.querySelector("#apod-date-info");
let dateInput = document.querySelector("#apod-date-input");
let spinner = document.querySelector("#apod-loading");
let viewFullBtn = document.querySelector("#viewFullBtn");
let imageContainer = document.querySelector("#apod-image-container")
let mediaType = document.querySelector("#apod-media-type");

dateInput.addEventListener("input", () => {
    dateInput = document.querySelector("#apod-date-input");
    let formattedDate = new Date(dateInput.value).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
    dateInputText.innerHTML = formattedDate;
})

const today = new Date().toISOString().split("T")[0];

dateInput.setAttribute("max", today);

async function getSpaceData(date) {
    let res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=zhJibX7wnb7TPxtps5Eet7LJZhxue9Sz2z3Abe6v&date=${date}`);
    let data = await res.json();
    console.log(data);
    return data;
}

async function updateInfo(date) {
    let data = await getSpaceData(date);
    localStorage.setItem(`apod-${date}`, JSON.stringify(data));

    localStorage.setItem("lastApodDate", date);

    let formattedDate = new Date(data.date).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
    dateTitle.innerHTML = `Astronomy Picture of the Day - ${formattedDate}`;

    let iframe = document.querySelector("#iframe");
    if (data.media_type === "video") {
        iframe.classList.remove("hidden");
        iframe.src = data.url;
        spinner.classList.add("hidden");
        spaceImage.classList.add("hidden");
        viewBtnDiv.classList.add("hidden");
    }
    else {
        iframe.classList.add("hidden");

        spinner.classList.remove("hidden");
        spaceImage.classList.add("hidden");
        viewBtnDiv.classList.add("hidden");

        spaceImage.src = data.hdurl;

        spaceImage.onload = () => {
            spinner.classList.add("hidden");
            spaceImage.classList.remove("hidden");
            viewBtnDiv.classList.remove("hidden");
        };
    }


    spaceTitle.innerHTML = data.title;
    dateDetails.innerHTML = `<i class="far fa-calendar mr-2"></i> ${data.date}`;
    spaceExplanation.innerHTML = data.explanation;
    let copyrights = data.copyright ? `&copy; ${data.copyright}` : "";
    copyRight.innerHTML = copyrights;
    mediaType.innerHTML = data.media_type;
    dateInfo.innerHTML = data.date;
    dateInputText.innerHTML = formattedDate;
    dateInput.value = data.date
}

let lastDate = localStorage.getItem("lastApodDate");
updateInfo(lastDate || today);

loadBtn.addEventListener("click", () => {
    updateInfo(dateInput.value);
});

todayBtn.addEventListener("click", () => {
    updateInfo(today);
});

viewFullBtn.addEventListener("click", () => {
    let fullImageUrl = spaceImage.src;
    window.open(fullImageUrl, "_blank");
});


// second Section

let launchesSection = document.querySelector("#launches");
let lan = document.querySelector("#lan");
let planett = document.querySelector("#planett");
let todaySpaceSection = document.querySelector("#today-in-space");
let planetSection = document.querySelector("#planets");
let todaySpace = document.querySelector("#todaySpace");

todaySpace.addEventListener("click", () => {
    todaySpace.classList.replace("text-slate-300", "bg-blue-500/10");
    todaySpace.classList.replace("hover:bg-slate-800", "text-blue-400");
    lan.classList.replace("bg-blue-500/10", "text-slate-300");
    lan.classList.replace("text-blue-400", "hover:bg-slate-800")
    planett.classList.replace("bg-blue-500/10", "text-slate-300");
    planett.classList.replace("text-blue-400", "hover:bg-slate-800");
    todaySpaceSection.classList.remove("hidden");
    planetSection.classList.add("hidden");
    launchesSection.classList.add("hidden");

});

lan.addEventListener("click", () => {
    lan.classList.replace("text-slate-300", "bg-blue-500/10");
    lan.classList.replace("hover:bg-slate-800", "text-blue-400");
    todaySpace.classList.replace("bg-blue-500/10", "text-slate-300");
    todaySpace.classList.replace("text-blue-400", "hover:bg-slate-800")
    planett.classList.replace("bg-blue-500/10", "text-slate-300");
    planett.classList.replace("text-blue-400", "hover:bg-slate-800");
    todaySpaceSection.classList.add("hidden");
    planetSection.classList.add("hidden");
    launchesSection.classList.remove("hidden");

});

planett.addEventListener("click", () => {
    planett.classList.replace("text-slate-300", "bg-blue-500/10");
    planett.classList.replace("hover:bg-slate-800", "text-blue-400");
    lan.classList.replace("bg-blue-500/10", "text-slate-300");
    lan.classList.replace("text-blue-400", "hover:bg-slate-800")
    todaySpace.classList.replace("bg-blue-500/10", "text-slate-300");
    todaySpace.classList.replace("text-blue-400", "hover:bg-slate-800");
    todaySpaceSection.classList.add("hidden");
    planetSection.classList.remove("hidden");
    launchesSection.classList.add("hidden");

});


async function getLaunchData() {
    let res = await fetch(`https://lldev.thespacedevs.com/2.3.0/launches/upcoming/?limit=10`);
    let data = await res.json();
    return data.results;
}

let featuredLaunch = document.querySelector("#featured-launch");
let launchedGrid = document.querySelector("#launches-grid");



async function updateCard() {
    let results = await getLaunchData();
    let date = new Date(results[0].net);

    let launchDate = date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC"
    });

    let launchTime = date.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
        timeZone: "UTC"
    }) + " UTC";

    featuredLaunch.innerHTML = `
     <div
            class="relative bg-slate-800/30 border border-slate-700 rounded-3xl overflow-hidden group hover:border-blue-500/50 transition-all">
            <div
              class="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity">
            </div>
            <div class="relative grid grid-cols-1 lg:grid-cols-2 gap-6 p-8">
              <div class="flex flex-col justify-between">
                <div>
                  <div class="flex items-center gap-3 mb-4">
                    <span
                      class="px-4 py-1.5 bg-blue-500/20 text-blue-400 rounded-full text-sm font-semibold flex items-center gap-2">
                      <i class="fas fa-star"></i>
                      Featured Launch
                    </span>
                    <span class="px-4 py-1.5 bg-green-500/20 text-green-400 rounded-full text-sm font-semibold">
                      ${results[0].status.abbrev}
                    </span>
                  </div>
                  <h3 class="text-3xl font-bold mb-3 leading-tight">
                   ${results[0].name}
                  </h3>
                  <div class="flex flex-col xl:flex-row xl:items-center gap-4 mb-6 text-slate-400">
                    <div class="flex items-center gap-2">
                      <i class="fas fa-building"></i>
                      <span>${results[0].launch_service_provider.name}</span>
                    </div>
                    <div class="flex items-center gap-2">
                      <i class="fas fa-rocket"></i>
                      <span>${results[0].rocket.configuration.name}</span>
                    </div>
                  </div>
                  <div
                    class="inline-flex items-center gap-3 px-6 py-3 bg-linear-to-r from-blue-500/20 to-purple-500/20 rounded-xl mb-6">
                    <i class="fas fa-clock text-2xl text-blue-400"></i>
                    <div>
                      <p class="text-2xl font-bold text-blue-400">2</p>
                      <p class="text-xs text-slate-400">Days Until Launch</p>
                    </div>
                  </div>
                  <div class="grid xl:grid-cols-2 gap-4 mb-6">
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-calendar"></i>
                        Launch Date
                      </p>
                      <p class="font-semibold">${launchDate}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-clock"></i>
                        Launch Time
                      </p>
                      <p class="font-semibold">${launchTime}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-map-marker-alt"></i>
                        Location
                      </p>
                      <p class="font-semibold text-sm">${results[0].pad.location.name}</p>
                    </div>
                    <div class="bg-slate-900/50 rounded-xl p-4">
                      <p class="text-xs text-slate-400 mb-1 flex items-center gap-2">
                        <i class="fas fa-globe"></i>
                        Country
                      </p>
                      <p class="font-semibold">${results[0].pad.location.country.name}</p>
                    </div>
                  </div>
                  <p class="text-slate-300 leading-relaxed mb-6">
                    ${results[0].mission.description}
                  </p>
                </div>
                <div class="flex flex-col md:flex-row gap-3">
                  <button
                    class="flex-1 self-start md:self-center px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition-colors font-semibold flex items-center justify-center gap-2">
                    <i class="fas fa-info-circle"></i>
                    View Full Details
                  </button>
                  <div class="icons self-end md:self-center">
                    <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                      <i class="far fa-heart"></i>
                    </button>
                    <button class="px-4 py-3 bg-slate-700 rounded-xl hover:bg-slate-600 transition-colors">
                      <i class="fas fa-bell"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div class="relative">
                <div class="relative h-full min-h-[400px] rounded-2xl overflow-hidden bg-slate-900/50">
                  <img src=${results[0].image.image_url}
                  alt="Falcon 9 Block 5 | CSG-3" class="w-full h-full object-cover" onerror="this.onerror=null; this.src='/images/launch-placeholder.png';">
                  <div class="absolute inset-0 bg-linear-to-t from-slate-900 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
    `

    for (let i = 1; i < results.length; ++i) {
        let date = new Date(results[i].net);

        let launchDate = date.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "UTC"
        });

        let launchTime = date.toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
            timeZone: "UTC"
        }) + " UTC";

        launchedGrid.innerHTML += `
            <div
            class="bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all group cursor-pointer">
            <div class="relative h-48 bg-slate-900/50 flex items-center justify-center">
              <img src= ${results[i].image?.image_url || "assets/images/launch-placeholder.png"}
              alt="Soyuz 2.1b/Fregat-M | AIST-2T 01 &amp; 02" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              onerror="this.onerror=null; this.src='assets/images/launch-placeholder.png';">
              <div class="absolute top-3 right-3">
                <span class="px-3 py-1 bg-green-500/90 text-white backdrop-blur-sm rounded-full text-xs font-semibold">
                  ${results[i].status.abbrev}
                </span>
              </div>
            </div>
            <div class="p-5">
              <div class="mb-3">
                <h4 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-blue-400 transition-colors">
                   ${results[i].name}
                </h4>
                <p class="text-sm text-slate-400 flex items-center gap-2">
                  <i class="fas fa-building text-xs"></i>
                  ${results[i].launch_service_provider.name}
                </p>
              </div>
              <div class="space-y-2 mb-4">
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-calendar text-slate-500 w-4"></i>
                  <span class="text-slate-300">${launchDate}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-clock text-slate-500 w-4"></i>
                  <span class="text-slate-300">${launchTime}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-rocket text-slate-500 w-4"></i>
                  <span class="text-slate-300">${results[i].rocket.configuration.name}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                  <i class="fas fa-map-marker-alt text-slate-500 w-4"></i>
                  <span class="text-slate-300 line-clamp-1">${results[i].pad.location.name}</span>
                </div>
              </div>
              <div class="flex items-center gap-2 pt-4 border-t border-slate-700">
                <button
                  class="flex-1 px-4 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors text-sm font-semibold">
                  Details
                </button>
                <button class="px-3 py-2 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                  <i class="far fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
        
        `
    }



}
updateCard();


// Third Section

async function getPlanetData(id) {
    let res = await fetch('https://solar-system-opendata-proxy.vercel.app/api/planets');
    let data = await res.json();
    let dataArray = data.bodies;
    let planet;
    for (let i = 0; i < dataArray.length; ++i) {
        if (dataArray[i].englishName.toLowerCase() === id) {
            planet = dataArray[i];
        }
    }
    return planet;
}

let planetCards = document.querySelectorAll("#planets-grid .planet-card");
let planetInfo = document.querySelector("#planetInfo");

async function showPlanetInfo(id) {
    let planet = await getPlanetData(id);

    let semimajorAxisKm = planet.semimajorAxis;
    let semimajorAxisMkm = semimajorAxisKm / 1_000_000;
    let formatted = semimajorAxisMkm.toFixed(1) + " M km";

    let perihelion = planet.perihelion;
    let PerihelionMKm = perihelion / 1_000_000;
    let formatted2 = PerihelionMKm.toFixed(1) + " M km";

    let aphelion = planet.aphelion;
    let aphelionMKm = aphelion / 1_000_000;
    let formatted3 = aphelionMKm.toFixed(1) + " M km";

    let escap = planet.escape / 1_000;

    planetInfo.innerHTML = `
        <div
            class="xl:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl md:rounded-2xl p-4 md:p-6 lg:p-8">
            <div class="flex flex-col xl:flex-row xl:items-start space-y-4 xl:space-y-0">
              <div class="relative h-48 w-48 md:h-64 md:w-64 shrink-0 mx-auto xl:mr-6">
                <img id="planet-detail-image" class="w-full h-full object-contain" src=${planet.image}
                  alt="earth planet detailed realistic render with clouds and continents" />
              </div>
              <div class="flex-1">
                <div class="flex items-center justify-between mb-3 md:mb-4">
                  <h3 id="planet-detail-name" class="text-2xl md:text-3xl font-space font-bold">
                    ${planet.englishName}
                  </h3>
                  <button class="w-10 h-10 bg-slate-700 rounded-lg hover:bg-slate-600 transition-colors">
                    <i class="far fa-heart"></i>
                  </button>
                </div>
                <p id="planet-detail-description"
                  class="text-slate-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
                 ${planet.description}
                </p>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2 md:gap-4 mt-4">
              <div class="bg-slate-900/50 rounded-lg p-3 md:p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-ruler text-xs"></i>
                  <span class="text-xs">Semimajor Axis</span>
                </p>
                <p id="planet-distance" class="text-sm md:text-lg font-semibold">
                  ${formatted}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-circle"></i>
                  Mean Radius
                </p>
                <p id="planet-radius" class="text-lg font-semibold">
                  ${planet.meanRadius}
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-weight"></i>
                  Mass
                </p>
                <p id="planet-mass" class="text-lg font-semibold">
                  ${planet.mass.massValue} × 10^${planet.mass.massExponent} kg
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-compress"></i>
                  Density
                </p>
                <p id="planet-density" class="text-lg font-semibold">
                 ${planet.density} g/cm³
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-sync-alt"></i>
                  Orbital Period
                </p>
                <p id="planet-orbital-period" class="text-lg font-semibold">
                  ${planet.sideralOrbit} days
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-redo"></i>
                  Rotation Period
                </p>
                <p id="planet-rotation" class="text-lg font-semibold">
                  ${planet.sideralRotation} hours
                </p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-moon"></i>
                  Moons
                </p>
                <p id="planet-moons" class="text-lg font-semibold"></p>
              </div>
              <div class="bg-slate-900/50 rounded-lg p-4">
                <p class="text-xs text-slate-400 mb-1 flex items-center gap-1">
                  <i class="fas fa-arrows-alt-v"></i>
                  Gravity
                </p>
                <p id="planet-gravity" class="text-lg font-semibold">
                  ${planet.gravity} m/s²
                </p>
              </div>
            </div>
          </div>
          <div class="space-y-6">
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-user-astronaut text-purple-400 mr-2"></i>
                Discovery Info
              </h4>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Discovered By</span>
                  <span id="planet-discoverer" class="font-semibold text-right"></span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Discovery Date</span>
                  <span id="planet-discovery-date" class="font-semibold"></span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Body Type</span>
                  <span id="planet-body-type" class="font-semibold">${planet.bodyType}</span>
                </div>
                <div class="flex justify-between items-center py-2">
                  <span class="text-slate-400">Volume</span>
                  <span id="planet-volume" class="font-semibold">${planet.vol.volValue} × 10^${planet.vol.volExponent} km³</span>
                </div>
              </div>
            </div>
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-lightbulb text-yellow-400 mr-2"></i>
                Quick Facts
              </h4>
              <ul id="planet-facts" class="space-y-3 text-sm">
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Mass: ${planet.mass.massValue} × 10^${planet.mass.massExponent} kg</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Surface gravity: ${planet.gravity} m/s²</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Density: ${planet.density} g/cm³</span>
                </li>
                <li class="flex items-start">
                  <i class="fas fa-check text-green-400 mt-1 mr-2"></i>
                  <span class="text-slate-300">Axial tilt: ${planet.axialTilt}°</span>
                </li>
              </ul>
            </div>
            <div class="bg-slate-800/50 border border-slate-700 rounded-2xl p-6">
              <h4 class="font-semibold mb-4 flex items-center">
                <i class="fas fa-satellite text-blue-400 mr-2"></i>
                Orbital Characteristics
              </h4>
              <div class="space-y-3 text-sm">
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Perihelion</span>
                  <span id="planet-perihelion" class="font-semibold">${formatted2}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Aphelion</span>
                  <span id="planet-aphelion" class="font-semibold">${formatted3}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Eccentricity</span>
                  <span id="planet-eccentricity" class="font-semibold">${planet.eccentricity}</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Inclination</span>
                  <span id="planet-inclination" class="font-semibold">${planet.inclination}°</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Axial Tilt</span>
                  <span id="planet-axial-tilt" class="font-semibold">${planet.axialTilt}°</span>
                </div>
                <div class="flex justify-between items-center py-2 border-b border-slate-700">
                  <span class="text-slate-400">Avg Temperature</span>
                  <span id="planet-temp" class="font-semibold">${planet.avgTemp}°C</span>
                </div>
                <div class="flex justify-between items-center py-2">
                  <span class="text-slate-400">Escape Velocity</span>
                  <span id="planet-escape" class="font-semibold">${escap} km/s</span>
                </div>
              </div>
            </div>
            <button class="w-full py-3 bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors font-semibold">
              <i class="fas fa-book mr-2"></i>Learn More
            </button>
          </div>
    `

    document.getElementById("planet-discoverer").textContent =
        planet.discoveredBy || "Known since antiquity";

    document.getElementById("planet-discovery-date").textContent =
        planet.discoveryDate || "Ancient times";

    document.getElementById("planet-moons").textContent =
        planet.moons?.length || 0;
}

planetCards.forEach(card => {
    card.addEventListener("click", () => {
        id = card.dataset.planetId;
        showPlanetInfo(id);
    })
});