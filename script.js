// Dinamik Yangiliklarni olish (AJAX yoki API orqali)
// Js professional changed
document.addEventListener("DOMContentLoaded", function() {
    fetch('https://api.example.com/news')
        .then(response => response.json())
        .then(data => {
            const newsContainer = document.getElementById('news-container');
            data.forEach(post => {
                const newsItem = document.createElement('div');
                newsItem.classList.add('news-item');
                newsItem.innerHTML = `
                    <h3>${post.title}</h3>
                    <p>${post.description}</p>
                    <a href="${post.link}" target="_blank">Batafsil</a>
                `;
                newsContainer.appendChild(newsItem);
            });
        })
        .catch(error => console.error('Error loading news:', error));
});
const express = require('express');
const app = express();
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/xiva_dunyo', { useNewUrlParser: true, useUnifiedTopology: true });

const newsSchema = new mongoose.Schema({
    title: String,
    description: String,
    link: String
});

const News = mongoose.model('News', newsSchema);

app.get('/api/news', (req, res) => {
    News.find({}, (err, news) => {
        if (err) {
            res.status(500).send('Error fetching news');
        } else {
            res.json(news);
        }
    });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault(); // Formani yubormaslik

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    if (name && email && message) {
        // AJAX orqali xabarni yuborish
        const xhr = new XMLHttpRequest();
        xhr.open('POST', '/send-message', true);  // URL bu yerda serverning endpointiga mos kelishi kerak
        xhr.setRequestHeader('Content-Type', 'application/json');
        xhr.onload = function() {
            if (xhr.status === 200) {
                alert('Xabaringiz yuborildi!');
            } else {
                alert('Xatolik yuz berdi!');
            }
        };
        xhr.send(JSON.stringify({ name, email, message }));
    } else {
        alert('Iltimos, barcha maydonlarni to\'ldiring!');
    }
});

// JS
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    entry.target.classList.toggle("show", entry.isIntersecting);
  });
});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));
const modal=document.getElementById("modal");
document.getElementById("openModal").onclick=()=>modal.style.display="flex";
document.getElementById("closeModal").onclick=()=>modal.style.display="none";
