const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");

menu?.addEventListener("click", () => {
  nav?.classList.toggle("open");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const dateInput = document.querySelector("#date");
if (dateInput) {
  dateInput.min = new Date().toISOString().split("T")[0];
}

const reviews = [
  {
    text: "“Aura mənim üçün artıq sadəcə salon deyil — özümə ayırdığım ən xoş saatdır. Hər dəfə eyni diqqət və gözəl nəticə.”",
    name: "Sevinc Quliyeva",
    service: "Saç dizaynı · daimi müştəri",
  },
  {
    text: "“İnteryer çox rahat, ustalar həqiqətən diqqətlidir. Manikürüm gözlədiyimdən də uzun müddət dəyişilməz qaldı.”",
    name: "Aylin Əliyeva",
    service: "Manikür · daimi müştəri",
  },
  {
    text: "“Üz baxımından sonra dərim çox təravətli oldu. Komandaya və Aura-ya təşəkkür edirəm.”",
    name: "Nərmin Həsənova",
    service: "Üz baxımı · yeni müştəri",
  },
];

let reviewIndex = 0;
const reviewText = document.querySelector("#reviewText");
const reviewName = document.querySelector("#reviewName");
const reviewService = document.querySelector("#reviewService");

function showReview(index) {
  const review = reviews[index];
  if (!reviewText || !reviewName || !reviewService) return;
  reviewText.textContent = review.text;
  reviewName.textContent = review.name;
  reviewService.textContent = review.service;
}

document.querySelector("#prev")?.addEventListener("click", () => {
  reviewIndex = (reviewIndex - 1 + reviews.length) % reviews.length;
  showReview(reviewIndex);
});

document.querySelector("#next")?.addEventListener("click", () => {
  reviewIndex = (reviewIndex + 1) % reviews.length;
  showReview(reviewIndex);
});

const bookingForm = document.querySelector("#bookingForm");
const message = document.querySelector("#message");
const toast = document.querySelector("#toast");

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const form = new FormData(bookingForm);
  const order = {
    id: Date.now(),
    service: form.get("service"),
    master: form.get("master"),
    date: form.get("date"),
    time: form.get("time"),
    name: form.get("name"),
    phone: form.get("phone"),
    status: "Yeni",
    createdAt: new Date().toISOString(),
  };

  const orders = JSON.parse(localStorage.getItem("auraOrders") || "[]");
  orders.push(order);
  localStorage.setItem("auraOrders", JSON.stringify(orders));

  if (message) {
    message.textContent = "Rezervasiya sorğunuz qəbul edildi.";
  }

  if (toast) {
    toast.textContent = "Rezervasiya uğurla göndərildi";
    toast.classList.add("on");
    setTimeout(() => toast.classList.remove("on"), 2600);
  }

  bookingForm.reset();
});
