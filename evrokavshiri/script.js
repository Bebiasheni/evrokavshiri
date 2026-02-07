const quotes = [
    "„ჩვენი გზა ევროპაშია, ხოლო ხსნა - განათლებასა და წიგნიერებაში“. - ნიკო ნიკოლაძე"
]
    
function changeQuote() {
  const random = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerText = quotes[random];
}
