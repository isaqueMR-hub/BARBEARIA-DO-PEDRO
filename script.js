// CONFIGURAÇÃO: substitua pelo WhatsApp do Pedro com código do país e DDD.
// Exemplo: 55319999999 (55 + DDD + número, somente dígitos).
const WHATSAPP_NUMBER = "5531990659671";

const form = document.getElementById("bookingForm");
const dateInput = document.getElementById("date");
const timeSelect = document.getElementById("time");
const errorBox = document.getElementById("formError");
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");

document.getElementById("year").textContent = new Date().getFullYear();

// Impede datas anteriores a hoje.
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localToday;

// Horários de referência. Ajuste conforme os dias e horários reais de atendimento.
const availableTimes = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30",
  "11:00", "11:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00"
];
availableTimes.forEach(time => {
  const option = document.createElement("option");
  option.value = time;
  option.textContent = time;
  timeSelect.appendChild(option);
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

function formatDate(dateString) {
  const [year, month, day] = dateString.split("-");
  return `${day}/${month}/${year}`;
}

function openWhatsApp(message) {
  const numberIsConfigured = /^\d{12,13}$/.test(WHATSAPP_NUMBER);
  if (!numberIsConfigured) {
    errorBox.textContent = "O site ainda precisa ser configurado com o número de WhatsApp do Pedro. Veja o comentário no início do arquivo script.js.";
    return;
  }
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

form.addEventListener("submit", event => {
  event.preventDefault();
  errorBox.textContent = "";

  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const name = String(data.get("clientName")).trim();
  const phone = String(data.get("clientPhone")).trim();
  const service = String(data.get("service"));
  const date = String(data.get("date"));
  const time = String(data.get("time"));
  const notes = String(data.get("notes")).trim();

  if (date < localToday) {
    errorBox.textContent = "Escolha uma data a partir de hoje.";
    return;
  }

  const message = [
    "Olá, Pedro! Gostaria de solicitar um agendamento.",
    "",
    `*Nome:* ${name}`,
    `*Meu WhatsApp:* ${phone}`,
    `*Serviço:* ${service}`,
    `*Data desejada:* ${formatDate(date)}`,
    `*Horário desejado:* ${time}`,
    notes ? `*Observação:* ${notes}` : "",
    "",
    "Você consegue confirmar a disponibilidade?"
  ].filter(Boolean).join("\n");

  openWhatsApp(message);
});

document.getElementById("floatingWhatsapp").addEventListener("click", event => {
  event.preventDefault();
  const message = "Olá, Pedro! Vim pelo seu site e gostaria de tirar uma dúvida sobre os horários.";
  openWhatsApp(message);
});
