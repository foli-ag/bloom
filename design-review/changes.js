const byId = (id) => document.getElementById(id)
const viewports = { phone: "390 px", small: "320 px · dark", desktop: "1120 px" }
const jobs = [
  [
    "parcels",
    "Find a parcel",
    "Mes parcelles",
    "Filtering for irrigated fields reduces the list from four parcels to two. Pagination disappears when both results fit on one page.",
    "All parcels",
    "Irrigated only",
  ],
  [
    "intervention",
    "Record fieldwork",
    "Nouvelle intervention",
    "The compact choices explain the difference between sowing and resowing. The form rejects zero bags. After saving, the confirmation repeats the operation and quantity.",
    "Entry form",
    "One bag saved",
  ],
  [
    "details",
    "Plan a visit",
    "Les Grands Champs",
    "The current tab, crop status and visit progress have different visual cues. A tap opens the next visit reminder without leaving the parcel.",
    "Overview",
    "Visit reminder",
  ],
  [
    "offline",
    "Retry a sync",
    "Synchronisation",
    "The warning explains where unsent work is kept. A simulated retry updates both rows and replaces the warning with a single confirmation.",
    "No network",
    "After retry",
  ],
  [
    "delete",
    "Delete a parcel",
    "Gestion de la parcelle",
    "The dialog names the parcel and all 14 affected interventions. Cancel comes first and returns focus to the opener. Only confirmation removes the sample record.",
    "Confirm",
    "Deleted",
  ],
]

function group(container, labels, change) {
  const buttons = labels.map((label, index) => {
    const button = document.createElement("button")
    button.textContent = label
    button.addEventListener("click", () => change(index))
    container.append(button)
    return button
  })
  return (selected) =>
    buttons.forEach((button, index) => button.setAttribute("aria-pressed", String(index === selected)))
}

// Keep the full image available even when a preview trims the empty Storybook canvas.
function capture(file, label, viewport) {
  const [width, height, x, y, w, h] = frames[file]
  const link = document.createElement("a")
  link.className = "capture"
  link.href = `screenshots/${file}`
  link.setAttribute("aria-label", `Open full screenshot: ${label}, ${viewports[viewport]}`)
  link.style.width = `${w}px`
  link.style.aspectRatio = `${w}/${h}`
  const img = document.createElement("img")
  img.alt = label
  img.width = width
  img.height = height
  img.style.width = `${(100 * width) / w}%`
  img.style.left = `${(-100 * x) / w}%`
  img.style.top = `${(-100 * y) / h}%`
  img.src = link.href
  link.append(img)
  return link
}

const picker = byId("component")
for (const [slug, name] of examples) picker.add(new Option(name, slug))
let current = examples.findIndex(([slug]) => slug === "checkbox")
let viewport = "phone"
function compare(index) {
  current = (index + examples.length) % examples.length
  const [slug, name, note, ...stories] = examples[current]
  picker.value = slug
  byId("note").innerHTML = `<h3><span>${current + 1} / ${examples.length}</span>${name}</h3><p>${note}</p>`
  const before = `${viewport}/${slug}.png`
  const after = `after/${before}`
  const figures = ["Before", "After"].map((phase, i) => {
    const file = i && frames[after] ? after : before
    const title =
      i && !frames[after] ? "same resting view" : stories[(viewport === "desktop" ? 2 : 0) + i].replaceAll("-", " ")
    const figure = document.createElement("figure")
    figure.innerHTML = `<figcaption><strong>${phase}</strong><span>${title} ↗</span></figcaption>`
    const picture = document.createElement("div")
    picture.className = viewport === "small" ? "shot dark" : "shot"
    picture.append(capture(file, `${name}, ${phase.toLowerCase()} · ${title}`, viewport))
    figure.append(picture)
    return figure
  })
  byId("comparison").replaceChildren(...figures)
  byId("original").href = `index.html#${slug}`
  byId("original").textContent = `Original ${name} review ↗`
}
byId("prev").onclick = () => compare(current - 1)
byId("next").onclick = () => compare(current + 1)
picker.onchange = () => compare(picker.selectedIndex)
const pickSize = group(document.querySelector("#compare .sizes"), Object.values(viewports), (index) => {
  viewport = Object.keys(viewports)[index]
  pickSize(index)
  compare(current)
})
pickSize(0)
compare(current)

let job = 0
let stage = 0
let jobViewport = "phone"
function showState(index) {
  stage = index
  const [slug, , name, , start, end] = jobs[job]
  pickState(stage)
  byId("jobimage").replaceChildren(
    capture(
      `after/${jobViewport}/farm_${slug}${stage ? "_next" : ""}.png`,
      `${name} · ${stage ? end : start}`,
      jobViewport,
    ),
  )
}
function showJob(index) {
  job = index
  pickJob(job)
  const [, , name, description, start, end] = jobs[job]
  byId("jobcopy").innerHTML = `<h3 lang="fr">${name}</h3><p>${description}</p>`
  const buttons = byId("state").children
  buttons[0].textContent = start
  buttons[1].textContent = end
  showState(0)
}
const pickJob = group(
  document.querySelector(".joblist"),
  jobs.map(([, title]) => title),
  showJob,
)
for (const [i, button] of document.querySelectorAll(".joblist button").entries()) {
  const number = document.createElement("span")
  number.setAttribute("aria-hidden", "true")
  number.textContent = `0${i + 1}`
  button.prepend(number)
}
const pickState = group(byId("state"), ["", ""], showState)
const pickJobSize = group(document.querySelector("#workflows .sizes"), Object.values(viewports), (index) => {
  jobViewport = Object.keys(viewports)[index]
  pickJobSize(index)
  showState(stage)
})
pickJobSize(0)
showJob(0)
